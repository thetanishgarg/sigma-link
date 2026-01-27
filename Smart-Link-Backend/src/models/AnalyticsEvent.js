const mongoose = require('mongoose');

const analyticsEventSchema = new mongoose.Schema({
    hub: {
        type: mongoose.Schema.ObjectId,
        ref: 'Hub',
        required: true
    },
    link: {
        type: mongoose.Schema.ObjectId,
        ref: 'Link'
    },
    eventType: {
        type: String,
        required: true,
        enum: ['visit', 'click']
    },
    metadata: {
        device: String,
        browser: String,
        os: String,
        country: String,
        city: String,
        ip: String,
        referer: String,
        userAgent: String
    }
}, {
    timestamps: true // Adds createdAt and updatedAt automatically
});

// Index for efficient date-range queries
analyticsEventSchema.index({ hub: 1, createdAt: -1 });
analyticsEventSchema.index({ hub: 1, eventType: 1 });

module.exports = mongoose.model('AnalyticsEvent', analyticsEventSchema);

