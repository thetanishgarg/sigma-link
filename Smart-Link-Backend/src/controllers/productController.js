const Product = require('../models/Product');

// @desc    Get all products
// @route   GET /api/shop
// @access  Private
exports.getProducts = async (req, res, next) => {
    try {
        const products = await Product.find({ user: req.user.id }).sort('-createdAt');
        
        // If no products, return mock/welcome data structure? 
        // Better to return empty list and let frontend handle "Add your first product"
        res.status(200).json({ success: true, count: products.length, data: products });
    } catch (err) {
        res.status(400).json({ success: false, error: err.message });
    }
};

// @desc    Create product
// @route   POST /api/shop
// @access  Private
exports.createProduct = async (req, res, next) => {
    try {
        req.body.user = req.user.id;
        const product = await Product.create(req.body);
        res.status(201).json({ success: true, data: product });
    } catch (err) {
        res.status(400).json({ success: false, error: err.message });
    }
};

// @desc    Delete product
// @route   DELETE /api/shop/:id
// @access  Private
exports.deleteProduct = async (req, res, next) => {
    try {
        const product = await Product.findOne({ _id: req.params.id, user: req.user.id });
        if (!product) {
            return res.status(404).json({ success: false, error: 'Product not found' });
        }
        await product.deleteOne();
        res.status(200).json({ success: true, data: {} });
    } catch (err) {
        res.status(400).json({ success: false, error: err.message });
    }
};
