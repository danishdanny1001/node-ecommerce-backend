const User = require('../models/User');
const Product = require('../models/Product');
const Order = require('../models/Order');


const getUsers = async (req, res) => {
    const users = await User.find().select('-password');
    res.json(users);
}


const deleteUser = async (req, res) => {
    const user = await User.findById(req.params.id);
    if (!user) return res.status(404).json({ message: 'User not found' });

    await user.remove();
    res.json({ message: 'User removed' });
}

const getSalesReport = async (req, res) => {
    const orders = await Order.find();
    const totalSales = orders.reduce((acc, order) => acc + order.totalPrice, 0);
    const totalOrders = orders.length;

    res.json({ totalSales, totalOrders });
}

module.exports = { getUsers, deleteUser, getSalesReport };
