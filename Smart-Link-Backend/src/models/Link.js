const mongoose = require('mongoose');

const linkSchema = new mongoose.Schema({
    hub: {
        type: mongoose.Schema.ObjectId,
        ref: 'Hub',
        required: true
    },
    label: {
        type: String,
        required: [true, 'Please add a label'],
        trim: true
    },
    url: {
        type: String,
        required: [true, 'Please add a URL'],
        match: [
            /^(https?:\/\/)?([\da-z\.-]+)\.([a-z\.]{2,6})([\/\w \.-]*)*\/?$|^(https?:\/\/)?localhost(:\d+)?(\/.*)?$/,
            'Please use a valid URL with HTTP or HTTPS'
        ]
    },
    icon: {
        type: String, // Store platform ID or emoji
        default: 'link'
    },
    type: {
        type: String,
        enum: ['url', 'header', 'music', 'video', 'commerce', 'collection', 'lead_capture', 'other'],
        default: 'url'
    },
    priority: {
        type: Number,
        default: 0
    },
    isActive: {
        type: Boolean,
        default: true
    },
    stats: {
        clicks: { type: Number, default: 0 },
        ctr: { type: Number, default: 0 }
    },
    createdAt: {
        type: Date,
        default: Date.now
    }
});

module.exports = mongoose.model('Link', linkSchema);
