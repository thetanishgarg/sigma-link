const mongoose = require('mongoose');

const agencySchema = new mongoose.Schema({
    user: {
        type: mongoose.Schema.ObjectId,
        ref: 'User',
        required: true
    },
    campaigns: [{
        name: { type: String, required: true },
        status: { type: String, enum: ['active', 'completed', 'pending'], default: 'active' },
        clicks: { type: Number, default: 0 },
        budget: { type: Number, default: 0 },
        spent: { type: Number, default: 0 }
    }],
    totalRevenue: { type: Number, default: 0 },
    partners: { type: Number, default: 0 },
    createdAt: {
        type: Date,
        default: Date.now
    }
});

module.exports = mongoose.model('Agency', agencySchema);
