const Hub = require('../models/Hub');
const Link = require('../models/Link');
const Rule = require('../models/Rule');
const Shout = require('../models/Shout'); // Import Shout model
const Lead = require('../models/Lead');
const AnalyticsEvent = require('../models/AnalyticsEvent');
const RuleEngine = require('../services/RuleEngine');

// @desc    Resolve public hub
// @route   GET /api/public/hubs/:slug
// @access  Public
exports.resolveHub = async (req, res, next) => {
    try {
        const { slug } = req.params;

        // 1. Find Hub (Case-insensitive)
        const hub = await Hub.findOne({ 
            slug: { $regex: new RegExp(`^${slug}$`, 'i') }, 
            isActive: true 
        });
        if (!hub) {
            return res.status(404).json({ success: false, error: 'Hub not found' });
        }

        // 2. Get Links, Rules, and Shouts
        const links = await Link.find({ hub: hub._id, isActive: true }).lean();
        const rules = await Rule.find({ hub: hub._id, isActive: true }).lean();
        const shouts = await Shout.find({ user: hub.user }).sort('-createdAt').limit(5).lean(); // Fetch last 5 shouts

        // 3. Prepare Context
        const context = {
            userAgent: req.headers['user-agent'],
            ip: req.ip || req.headers['x-forwarded-for'] || req.connection.remoteAddress
        };

        // 4. Evaluate Rules
        const linkActions = RuleEngine.evaluate(rules, context);

        // 5. Apply Actions
        let processedLinks = links.map(link => {
            const linkId = link._id.toString();
            const actionInfo = linkActions.get(linkId);

            if (actionInfo) {
                if (actionInfo.action === 'hide') return null;
                if (actionInfo.action === 'prioritize') {
                    link.priority += actionInfo.priorityAdjustment;
                }
                // 'redirect' handled if intelligent routing is on, or we can flag it here
                if (actionInfo.action === 'redirect') {
                   link.isRedirectTarget = true;
                }
            }
            return link;
        }).filter(l => l !== null);

        // Sort by priority (descending)
        processedLinks.sort((a, b) => b.priority - a.priority);

        // 6. Intelligent Routing Check
        if (hub.intelligentRouting) {
            // Find the best link (top of the list or marked redirect)
            const targetLink = processedLinks.find(l => l.isRedirectTarget) || processedLinks[0];
            if (targetLink) {
                await this.logEvent(hub._id, targetLink._id, 'visit', context);
                // In a real API, we might return a redirect status, but for JSON API we return the target
                return res.status(200).json({ success: true, redirect: targetLink.url, data: targetLink });
            }
        }

        // 7. Log Visit Event
        await this.logEvent(hub._id, null, 'visit', context);

        res.status(200).json({
            success: true,
            data: {
                hub,
                links: processedLinks,
                shouts // Return shouts
            }
        });
    } catch (err) {
        res.status(400).json({ success: false, error: err.message });
    }
};

// @desc    Track click
// @route   POST /api/public/links/:id/click
// @access  Public
exports.trackClick = async (req, res, next) => {
    try {
        const link = await Link.findById(req.params.id);
        if (!link) {
            return res.status(404).json({ success: false, error: 'Link not found' });
        }

        // Increment click count
        link.stats.clicks += 1;
        await link.save();

        // Log Event
        const context = {
            userAgent: req.headers['user-agent'],
            ip: req.ip || req.headers['x-forwarded-for'] || req.connection.remoteAddress
        };
        await this.logEvent(link.hub, link._id, 'click', context);

        res.status(200).json({ success: true });
    } catch (err) {
        res.status(400).json({ success: false, error: err.message });
    }
};

// Helper to log events
exports.logEvent = async (hubId, linkId, eventType, context) => {
    try {
        await AnalyticsEvent.create({
            hub: hubId,
            link: linkId,
            eventType,
            metadata: {
                ip: context.ip,
                userAgent: context.userAgent
            }
        });
    } catch (err) {
        console.error('Failed to log event:', err);
    }
};

// @desc    Capture lead from public profile
// @route   POST /api/public/leads
// @access  Public
exports.captureLead = async (req, res, next) => {
    try {
        const { email, hubId } = req.body;

        if (!email || !hubId) {
            return res.status(400).json({ success: false, error: 'Please provide email and hub ID' });
        }

        const hub = await Hub.findById(hubId);
        if (!hub) {
            return res.status(404).json({ success: false, error: 'Hub not found' });
        }

        await Lead.create({
            email,
            hub: hubId,
            user: hub.user
        });

        res.status(201).json({ success: true, message: 'Subscribed successfully' });
    } catch (err) {
        res.status(400).json({ success: false, error: err.message });
    }
};
