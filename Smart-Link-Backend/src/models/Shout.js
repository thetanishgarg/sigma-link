const mongoose = require('mongoose');

const shoutSchema = new mongoose.Schema({
    user: {
        type: mongoose.Schema.ObjectId,
        ref: 'User',
        required: true
    },
    content: {
        type: String,
        required: [true, 'Please add text content'],
        trim: true,
        maxlength: [280, 'Content cannot be more than 280 characters']
    },
    mediaUrl: {
        type: String
    },
    mediaType: {
        type: String,
        enum: ['image', 'video', 'none'],
        default: 'none'
    },
    likes: [{
        type: mongoose.Schema.ObjectId,
        ref: 'User'
    }],
    boosts: [{
        type: mongoose.Schema.ObjectId,
        ref: 'User'
    }],
    createdAt: {
        type: Date,
        default: Date.now
    }
});

module.exports = mongoose.model('Shout', shoutSchema);
