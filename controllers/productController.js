const Product = require('../models/Product');


const createProduct = async (req, res) => {
    const { name, description, price, quantity } = req.body;
    const product = new Product({ name, description, price, quantity, user: req.user._id });
    const createdProduct = await product.save();
    res.status(201).json(createdProduct);
}

const getProducts = async (req, res) => {
    const products = await Product.find({ user: req.user._id });
    res.json(products);
}


const updateProduct = async (req, res) => {
    const product = await Product.findById(req.params.id);
    if (product.user.toString() !== req.user._id.toString()) {
        return res.status(403).json({ message: 'Not authorized' });
    }

    Object.assign(product, req.body);
    const updatedProduct = await product.save();
    res.json(updatedProduct);
}


const deleteProduct = async (req, res) => {
    const product = await Product.findById(req.params.id);
    if (!product) return res.status(404).json({ message: 'Product not found' });

    if (product.user.toString() !== req.user._id.toString()) {
        return res.status(403).json({ message: 'Not authorized' });
    }

    await product.remove();
    res.json({ message: 'Product removed' });
}

module.exports = { createProduct, getProducts, updateProduct, deleteProduct };
