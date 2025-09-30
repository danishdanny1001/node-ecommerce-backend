const Order = require('../models/Order');
const Product = require('../models/Product');


const createOrder = async (req, res) => {
    const { orderItems } = req.body;
    if (!orderItems || orderItems.length === 0) return res.status(400).json({ message: 'No items in order' });

    let totalPrice = 0;
    const updatedOrderItems = await Promise.all(orderItems.map(async (item) => {
        const product = await Product.findById(item.product);
        if (!product) throw new Error(`Product ${item.product} not found`);
        totalPrice += product.price * item.quantity;
        return { product: product._id, quantity: item.quantity, price: product.price };
    }));

    const order = await Order.create({
        user: req.user._id,
        orderItems: updatedOrderItems,
        totalPrice
    });

    res.status(201).json(order);
}


const getMyOrders = async (req, res) => {
    const orders = await Order.find({ user: req.user._id }).populate('orderItems.product', 'name price');
    res.json(orders);
}


const getAllOrders = async (req, res) => {
    const orders = await Order.find().populate('user', 'name email').populate('orderItems.product', 'name price');
    res.json(orders);
}


const updateOrderStatus = async (req, res) => {
    const order = await Order.findById(req.params.id);
    if (!order) return res.status(404).json({ message: 'Order not found' });

    order.status = req.body.status || order.status;
    const updatedOrder = await order.save();
    res.json(updatedOrder);
}

module.exports = { createOrder, getMyOrders, getAllOrders, updateOrderStatus };
