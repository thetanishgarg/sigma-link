const Hub = require('../models/Hub');
const Link = require('../models/Link');

// @desc    Get all hubs for logged in user
// @route   GET /api/hubs
// @access  Private
exports.getHubs = async (req, res, next) => {
    try {
        const hubs = await Hub.find({ user: req.user.id });
        res.status(200).json({ success: true, count: hubs.length, data: hubs });
    } catch (err) {
        res.status(400).json({ success: false, error: err.message });
    }
};

// @desc    Get single hub
// @route   GET /api/hubs/:id
// @access  Private
exports.getHub = async (req, res, next) => {
    try {
        const hub = await Hub.findOne({ _id: req.params.id, user: req.user.id });
        if (!hub) {
            return res.status(404).json({ success: false, error: 'Hub not found' });
        }
        res.status(200).json({ success: true, data: hub });
    } catch (err) {
        res.status(400).json({ success: false, error: err.message });
    }
};

// @desc    Create new hub
// @route   POST /api/hubs
// @access  Private
exports.createHub = async (req, res, next) => {
    try {
        req.body.user = req.user.id;
        const hub = await Hub.create(req.body);
        res.status(201).json({ success: true, data: hub });
    } catch (err) {
        res.status(400).json({ success: false, error: err.message });
    }
};

// @desc    Update hub
// @route   PUT /api/hubs/:id
// @access  Private
exports.updateHub = async (req, res, next) => {
    try {
        let hub = await Hub.findOne({ _id: req.params.id, user: req.user.id });
        if (!hub) {
            return res.status(404).json({ success: false, error: 'Hub not found' });
        }

        hub = await Hub.findByIdAndUpdate(req.params.id, req.body, {
            new: true,
            runValidators: true
        });

        res.status(200).json({ success: true, data: hub });
    } catch (err) {
        res.status(400).json({ success: false, error: err.message });
    }
};

// @desc    Delete hub
// @route   DELETE /api/hubs/:id
// @access  Private
exports.deleteHub = async (req, res, next) => {
    try {
        const hub = await Hub.findOne({ _id: req.params.id, user: req.user.id });
        if (!hub) {
            return res.status(404).json({ success: false, error: 'Hub not found' });
        }

        await hub.deleteOne();
        await Link.deleteMany({ hub: req.params.id });

        res.status(200).json({ success: true, data: {} });
    } catch (err) {
        res.status(400).json({ success: false, error: err.message });
    }
};

// --- Link Management ---

// @desc    Add link to hub
// @route   POST /api/hubs/:hubId/links
// @access  Private
exports.addLink = async (req, res, next) => {
    try {
        const hub = await Hub.findOne({ _id: req.params.hubId, user: req.user.id });
        if (!hub) {
            return res.status(404).json({ success: false, error: 'Hub not found' });
        }

        req.body.hub = req.params.hubId;
        const link = await Link.create(req.body);

        res.status(201).json({ success: true, data: link });
    } catch (err) {
        res.status(400).json({ success: false, error: err.message });
    }
};

// @desc    Get all links for a hub
// @route   GET /api/hubs/:hubId/links
// @access  Private
exports.getLinks = async (req, res, next) => {
    try {
        const links = await Link.find({ hub: req.params.hubId }).sort('-priority');
        res.status(200).json({ success: true, count: links.length, data: links });
    } catch (err) {
        res.status(400).json({ success: false, error: err.message });
    }
};

// @desc    Update link
// @route   PUT /api/links/:id
// @access  Private
exports.updateLink = async (req, res, next) => {
    try {
        let link = await Link.findById(req.params.id).populate('hub');
        if (!link || link.hub.user.toString() !== req.user.id) {
            return res.status(404).json({ success: false, error: 'Link not found or not authorized' });
        }

        link = await Link.findByIdAndUpdate(req.params.id, req.body, {
            new: true,
            runValidators: true
        });

        res.status(200).json({ success: true, data: link });
    } catch (err) {
        res.status(400).json({ success: false, error: err.message });
    }
};

// @desc    Delete link
// @route   DELETE /api/links/:id
// @access  Private
exports.deleteLink = async (req, res, next) => {
    try {
        const link = await Link.findById(req.params.id).populate('hub');
        if (!link || link.hub.user.toString() !== req.user.id) {
            return res.status(404).json({ success: false, error: 'Link not found or not authorized' });
        }

        await link.deleteOne();

        res.status(200).json({ success: true, data: {} });
    } catch (err) {
        res.status(400).json({ success: false, error: err.message });
    }
};
// @desc    Check if slug is available
// @route   POST /api/hubs/check-slug
// @access  Public
exports.checkSlug = async (req, res, next) => {
    try {
        const { slug } = req.body;
        
        if (!slug) {
             return res.status(400).json({ success: false, error: 'Please provide a slug' });
        }

        const hub = await Hub.findOne({ slug });
        
        if (hub) {
            return res.status(200).json({ success: true, available: false, message: 'Username is taken' });
        }

        res.status(200).json({ success: true, available: true, message: 'Username is available' });
    } catch (err) {
        res.status(400).json({ success: false, error: err.message });
    }
};

exports.reorderLinks = async (req, res, next) => {
    try {
        const { linkIds } = req.body; // Array of IDs in new order

        if (!linkIds || !Array.isArray(linkIds)) {
            return res.status(400).json({ success: false, error: 'Please provide an array of linkIds' });
        }

        const promises = linkIds.map((id, index) => {
            return Link.findByIdAndUpdate(id, { priority: linkIds.length - index });
        });

        await Promise.all(promises);

        res.status(200).json({ success: true, data: {} });
    } catch (err) {
        res.status(400).json({ success: false, error: err.message });
    }
};
