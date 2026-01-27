const Agency = require('../models/Agency');

// @desc    Get agency dashboard data
// @route   GET /api/agency
// @access  Private
exports.getAgencyData = async (req, res, next) => {
    try {
        let agency = await Agency.findOne({ user: req.user.id });
        
        if (!agency) {
            // Create default agency profile if not exists
            agency = await Agency.create({
                user: req.user.id,
                campaigns: [
                    { name: "Summer Launch", status: "active", clicks: 1240, budget: 500, spent: 350 },
                    { name: "Influencer Outreach", status: "pending", clicks: 0, budget: 1000, spent: 0 }
                ],
                totalRevenue: 12500,
                partners: 4
            });
        }

        res.status(200).json({ success: true, data: agency });
    } catch (err) {
        res.status(400).json({ success: false, error: err.message });
    }
};

// @desc    Create/Update campaign
// @route   POST /api/agency/campaigns
// @access  Private
exports.createCampaign = async (req, res, next) => {
    try {
        let agency = await Agency.findOne({ user: req.user.id });
        if (!agency) {
            return res.status(404).json({ success: false, error: 'Agency profile not found' });
        }

        agency.campaigns.push(req.body);
        await agency.save();

        res.status(201).json({ success: true, data: agency });
    } catch (err) {
        res.status(400).json({ success: false, error: err.message });
    }
};
