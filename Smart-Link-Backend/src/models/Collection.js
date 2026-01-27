const mongoose = require('mongoose');

const collectionSchema = new mongoose.Schema({
    hub: {
        type: mongoose.Schema.ObjectId,
        ref: 'Hub',
        required: true
    },
    title: {
        type: String,
        required: [true, 'Please add a title'],
        trim: true
    },
    description: {
        type: String,
        trim: true
    },
    links: [{
        type: mongoose.Schema.ObjectId,
        ref: 'Link'
    }],
    isActive: {
        type: Boolean,
        default: true
    },
    createdAt: {
        type: Date,
        default: Date.now
    }
});

module.exports = mongoose.model('Collection', collectionSchema);
