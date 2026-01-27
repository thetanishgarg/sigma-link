const mongoose = require('mongoose');

const plannerPostSchema = new mongoose.Schema({
    user: {
        type: mongoose.Schema.ObjectId,
        ref: 'User',
        required: true
    },
    content: { type: String, required: true },
    platform: { type: String, enum: ['instagram', 'twitter', 'linkedin', 'facebook', 'tiktok'], required: true },
    image: { type: String },
    scheduledDate: { type: Date, required: true },
    status: { type: String, enum: ['draft', 'scheduled', 'posted', 'failed'], default: 'scheduled' },
    createdAt: {
        type: Date,
        default: Date.now
    }
});

module.exports = mongoose.model('PlannerPost', plannerPostSchema);
