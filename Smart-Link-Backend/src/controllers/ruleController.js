const Rule = require('../models/Rule');
const Hub = require('../models/Hub');

// @desc    Get all rules for a hub
// @route   GET /api/rules/hub/:hubId
// @access  Private
exports.getRulesByHub = async (req, res, next) => {
    try {
        const hub = await Hub.findOne({ _id: req.params.hubId, user: req.user.id });
        if (!hub) {
            return res.status(404).json({ success: false, error: 'Hub not found' });
        }

        const rules = await Rule.find({ hub: req.params.hubId }).populate('link');
        res.status(200).json({ success: true, count: rules.length, data: rules });
    } catch (err) {
        res.status(400).json({ success: false, error: err.message });
    }
};

// @desc    Create a rule
// @route   POST /api/rules
// @access  Private
exports.createRule = async (req, res, next) => {
    try {
        const { hub: hubId } = req.body;
        const hub = await Hub.findOne({ _id: hubId, user: req.user.id });
        if (!hub) {
            return res.status(404).json({ success: false, error: 'Hub not found' });
        }

        const rule = await Rule.create(req.body);
        res.status(201).json({ success: true, data: rule });
    } catch (err) {
        res.status(400).json({ success: false, error: err.message });
    }
};

// @desc    Update a rule
// @route   PUT /api/rules/:id
// @access  Private
exports.updateRule = async (req, res, next) => {
    try {
        let rule = await Rule.findById(req.params.id).populate('hub');
        if (!rule || rule.hub.user.toString() !== req.user.id) {
            return res.status(404).json({ success: false, error: 'Rule not found' });
        }

        rule = await Rule.findByIdAndUpdate(req.params.id, req.body, {
            new: true,
            runValidators: true
        });

        res.status(200).json({ success: true, data: rule });
    } catch (err) {
        res.status(400).json({ success: false, error: err.message });
    }
};

// @desc    Delete a rule
// @route   DELETE /api/rules/:id
// @access  Private
exports.deleteRule = async (req, res, next) => {
    try {
        const rule = await Rule.findById(req.params.id).populate('hub');
        if (!rule || rule.hub.user.toString() !== req.user.id) {
            return res.status(404).json({ success: false, error: 'Rule not found' });
        }

        await rule.deleteOne();
        res.status(200).json({ success: true, data: {} });
    } catch (err) {
        res.status(400).json({ success: false, error: err.message });
    }
};
