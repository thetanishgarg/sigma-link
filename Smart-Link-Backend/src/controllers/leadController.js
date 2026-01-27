const Lead = require('../models/Lead');
const Hub = require('../models/Hub');

// @desc    Get all leads for the logged in user
// @route   GET /api/leads
// @access  Private
exports.getLeads = async (req, res, next) => {
    try {
        const leads = await Lead.find({ user: req.user.id }).sort('-createdAt');
        res.status(200).json({ success: true, count: leads.length, data: leads });
    } catch (err) {
        res.status(400).json({ success: false, error: err.message });
    }
};

// @desc    Create a lead (Public)
// @route   POST /api/leads
// @access  Public
exports.createLead = async (req, res, next) => {
    try {
        const { email, name, source, hubId } = req.body;

        const hub = await Hub.findById(hubId);
        if (!hub) {
            return res.status(404).json({ success: false, error: 'Hub not found' });
        }

        const lead = await Lead.create({
            email,
            name,
            source,
            hub: hubId,
            user: hub.user
        });

        res.status(201).json({ success: true, data: lead });
    } catch (err) {
        res.status(400).json({ success: false, error: err.message });
    }
};
