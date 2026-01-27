const mongoose = require('mongoose');

const LeadSchema = new mongoose.Schema({
    email: {
        type: String,
        required: [true, 'Please add an email'],
        match: [
            /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/,
            'Please add a valid email'
        ]
    },
    name: {
        type: String,
        trim: true
    },
    source: {
        type: String,
        default: 'SmartLink'
    },
    hub: {
        type: mongoose.Schema.ObjectId,
        ref: 'Hub',
        required: true
    },
    user: { 
        type: mongoose.Schema.ObjectId,
        ref: 'User',
        required: true
    },
    createdAt: {
        type: Date,
        default: Date.now
    }
});

module.exports = mongoose.model('Lead', LeadSchema);
