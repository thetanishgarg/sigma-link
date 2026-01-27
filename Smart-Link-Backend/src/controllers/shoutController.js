const Shout = require('../models/Shout');

// @desc    Get all shouts (global feed)
// @route   GET /api/shouts
// @access  Public
exports.getShouts = async (req, res, next) => {
    try {
        const shouts = await Shout.find().populate('user', 'name avatar').sort('-createdAt');
        res.status(200).json({ success: true, count: shouts.length, data: shouts });
    } catch (err) {
        res.status(400).json({ success: false, error: err.message });
    }
};

// @desc    Get user's shouts
// @route   GET /api/shouts/me
// @access  Private
exports.getMyShouts = async (req, res, next) => {
    try {
        const shouts = await Shout.find({ user: req.user.id }).populate('user', 'name avatar').sort('-createdAt');
        res.status(200).json({ success: true, count: shouts.length, data: shouts });
    } catch (err) {
        res.status(400).json({ success: false, error: err.message });
    }
};

// @desc    Create new shout
// @route   POST /api/shouts
// @access  Private
exports.createShout = async (req, res, next) => {
    try {
        req.body.user = req.user.id;
        const shout = await Shout.create(req.body);
        res.status(201).json({ success: true, data: shout });
    } catch (err) {
        res.status(400).json({ success: false, error: err.message });
    }
};

// @desc    Like a shout
// @route   PUT /api/shouts/:id/like
// @access  Private
exports.likeShout = async (req, res, next) => {
    try {
        const shout = await Shout.findById(req.params.id);
        if (!shout) {
            return res.status(404).json({ success: false, error: 'Shout not found' });
        }

        // Add user to likes if not already there
        if (!shout.likes.includes(req.user.id)) {
            shout.likes.push(req.user.id);
            await shout.save();
        }

        res.status(200).json({ success: true, data: shout });
    } catch (err) {
        res.status(400).json({ success: false, error: err.message });
    }
};

// @desc    Boost a shout
// @route   PUT /api/shouts/:id/boost
// @access  Private
exports.boostShout = async (req, res, next) => {
    try {
        const shout = await Shout.findById(req.params.id);
        if (!shout) {
            return res.status(404).json({ success: false, error: 'Shout not found' });
        }

        if (!shout.boosts.includes(req.user.id)) {
            shout.boosts.push(req.user.id);
            await shout.save();
        }

        res.status(200).json({ success: true, data: shout });
    } catch (err) {
        res.status(400).json({ success: false, error: err.message });
    }
};
