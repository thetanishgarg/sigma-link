const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
    user: {
        type: mongoose.Schema.ObjectId,
        ref: 'User',
        required: true
    },
    title: { type: String, required: true },
    price: { type: Number, required: true },
    image: { type: String, default: '' },
    url: { type: String, default: '' }, // External link (e.g. Shopify)
    description: { type: String },
    category: { type: String, default: 'Digital' },
    sales: { type: Number, default: 0 },
    revenue: { type: Number, default: 0 },
    isActive: { type: Boolean, default: true },
    createdAt: {
        type: Date,
        default: Date.now
    }
});

module.exports = mongoose.model('Product', productSchema);
