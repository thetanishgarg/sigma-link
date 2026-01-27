const mongoose = require('mongoose');

const ruleSchema = new mongoose.Schema({
    hub: {
        type: mongoose.Schema.ObjectId,
        ref: 'Hub',
        required: true
    },
    link: {
        type: mongoose.Schema.ObjectId,
        ref: 'Link',
        required: true
    },
    type: {
        type: String,
        required: true,
        enum: ['time', 'device', 'location', 'performance']
    },
    condition: {
        // Time: { startTime: '09:00', endTime: '18:00', days: [1,2,3,4,5] }
        // Device: { deviceType: 'mobile' | 'desktop' }
        // Location: { country: 'IN' | 'US' }
        // Performance: { threshold: 0.1, metric: 'ctr' }
        type: Map,
        of: mongoose.Schema.Types.Mixed
    },
    action: {
        type: String,
        required: true,
        enum: ['show', 'hide', 'prioritize', 'redirect'],
        default: 'show'
    },
    priorityAdjustment: {
        type: Number,
        default: 1
    },
    isActive: {
        type: Boolean,
        default: true
    },
    createdAt: {
        type: Date,
        default: Date.now
    }
});

module.exports = mongoose.model('Rule', ruleSchema);
