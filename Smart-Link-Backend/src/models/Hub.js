const mongoose = require('mongoose');

const hubSchema = new mongoose.Schema({
    user: {
        type: mongoose.Schema.ObjectId,
        ref: 'User',
        required: true
    },
    title: {
        type: String,
        required: [true, 'Please add a title'],
        trim: true,
        maxlength: [50, 'Title cannot be more than 50 characters']
    },
    description: {
        type: String,
        maxlength: [500, 'Description cannot be more than 500 characters']
    },
    slug: {
        type: String,
        required: true,
        unique: true,
        trim: true
    },
    theme: {
        id: { type: String, default: 'air-white' },
        backgroundColor: { type: String, default: '#ffffff' },
        textColor: { type: String, default: '#000000' },
        accentColor: { type: String, default: '#7839EE' }
    },
    // Gradient background configuration
    backgroundGradient: {
        enabled: { type: Boolean, default: false },
        colors: [{ type: String }],
        direction: { type: String, default: '135deg' }
    },
    // Background pattern configuration
    backgroundPattern: {
        type: { type: String, default: 'none' }, // none, dots, grid, lines
        opacity: { type: Number, default: 0.1 }
    },
    backgroundImage: { type: String },
    // Button configuration
    buttonConfig: {
        style: { type: String, default: 'fill-rounded' },
        color: { type: String, default: '#000000' },
        textColor: { type: String, default: '#ffffff' },
        shadow: { type: Boolean, default: false },
        glow: { type: Boolean, default: false },
        borderWidth: { type: Number, default: 2 }
    },
    // Avatar configuration  
    avatarConfig: {
        borderColor: { type: String, default: 'transparent' },
        borderWidth: { type: Number, default: 0 },
        shadow: { type: Boolean, default: false },
        shape: { type: String, default: 'circle' } // circle, rounded-square, square
    },
    // Card/glassmorphism configuration
    cardStyle: {
        blur: { type: Number, default: 0 },
        opacity: { type: Number, default: 1 },
        borderRadius: { type: Number, default: 20 }
    },
    // Social icon style
    socialIconStyle: { type: String, default: 'filled' }, // filled, outlined, minimal
    // Spacing controls
    spacing: {
        vertical: { type: Number, default: 12 },
        horizontal: { type: Number, default: 16 }
    },
    font: { type: String, default: 'inter' },
    buttonStyle: { type: String, default: 'fill-rounded' },
    profileLayout: { type: String, default: 'list' },
    baseEffect: { type: String, default: 'none' },
    identityEngineEnabled: { type: Boolean, default: false },
    aiAssistantEnabled: { type: Boolean, default: true },
    showBranding: { type: Boolean, default: true },
    profileOverlayImage: { type: String },
    intelligentRouting: {
        type: Boolean,
        default: false
    },
    isActive: {
        type: Boolean,
        default: true
    },
    createdAt: {
        type: Date,
        default: Date.now
    },
    // Newsletter/Lead Capture Configuration
    newsletterConfig: {
        enabled: { type: Boolean, default: false },
        title: { type: String, default: 'Join my newsletter' },
        description: { type: String, default: 'Get exclusive updates straight to your inbox.' },
        buttonText: { type: String, default: 'Subscribe' },
        emailPlaceholder: { type: String, default: 'Your email address' }
    }
});

module.exports = mongoose.model('Hub', hubSchema);

