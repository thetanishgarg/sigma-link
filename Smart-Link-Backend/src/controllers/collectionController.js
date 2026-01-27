const Collection = require('../models/Collection');
const Hub = require('../models/Hub');

// @desc    Get all collections for a hub
// @route   GET /api/hubs/:hubId/collections
// @access  Private
exports.getCollections = async (req, res, next) => {
    try {
        const hub = await Hub.findOne({ _id: req.params.hubId, user: req.user.id });
        if (!hub) {
            return res.status(404).json({ success: false, error: 'Hub not found' });
        }

        const collections = await Collection.find({ hub: req.params.hubId }).populate('links');
        res.status(200).json({ success: true, count: collections.length, data: collections });
    } catch (err) {
        res.status(400).json({ success: false, error: err.message });
    }
};

// @desc    Create new collection
// @route   POST /api/hubs/:hubId/collections
// @access  Private
exports.createCollection = async (req, res, next) => {
    try {
        const hub = await Hub.findOne({ _id: req.params.hubId, user: req.user.id });
        if (!hub) {
            return res.status(404).json({ success: false, error: 'Hub not found' });
        }

        req.body.hub = req.params.hubId;
        const collection = await Collection.create(req.body);

        res.status(201).json({ success: true, data: collection });
    } catch (err) {
        res.status(400).json({ success: false, error: err.message });
    }
};

// @desc    Update collection
// @route   PUT /api/collections/:id
// @access  Private
exports.updateCollection = async (req, res, next) => {
    try {
        let collection = await Collection.findById(req.params.id).populate('hub');
        if (!collection || collection.hub.user.toString() !== req.user.id) {
            return res.status(404).json({ success: false, error: 'Collection not found or not authorized' });
        }

        collection = await Collection.findByIdAndUpdate(req.params.id, req.body, {
            new: true,
            runValidators: true
        });

        res.status(200).json({ success: true, data: collection });
    } catch (err) {
        res.status(400).json({ success: false, error: err.message });
    }
};

// @desc    Delete collection
// @route   DELETE /api/collections/:id
// @access  Private
exports.deleteCollection = async (req, res, next) => {
    try {
        const collection = await Collection.findById(req.params.id).populate('hub');
        if (!collection || collection.hub.user.toString() !== req.user.id) {
            return res.status(404).json({ success: false, error: 'Collection not found or not authorized' });
        }

        await collection.deleteOne();

        res.status(200).json({ success: true, data: {} });
    } catch (err) {
        res.status(400).json({ success: false, error: err.message });
    }
};
