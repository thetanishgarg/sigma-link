const AnalyticsEvent = require('../models/AnalyticsEvent');
const Link = require('../models/Link');
const Hub = require('../models/Hub');

// Helper to parse userAgent into device type
const parseDeviceType = (userAgent = '') => {
    const ua = userAgent.toLowerCase();
    if (/mobile|android|iphone|ipad|ipod|blackberry|iemobile|opera mini/i.test(ua)) {
        if (/ipad|tablet/i.test(ua)) return 'Tablet';
        return 'Mobile';
    }
    return 'Desktop';
};

// Helper to extract domain from referer
const parseReferrerDomain = (referer = '') => {
    if (!referer || referer === 'direct') return 'Direct';
    try {
        const url = new URL(referer);
        const host = url.hostname.replace('www.', '');
        // Map common domains to friendly names
        if (host.includes('instagram')) return 'Instagram';
        if (host.includes('youtube')) return 'YouTube';
        if (host.includes('twitter') || host.includes('x.com')) return 'Twitter/X';
        if (host.includes('facebook')) return 'Facebook';
        if (host.includes('tiktok')) return 'TikTok';
        if (host.includes('linkedin')) return 'LinkedIn';
        if (host.includes('google')) return 'Google';
        return host;
    } catch {
        return 'Other';
    }
};

// @desc    Get hub-level analytics
// @route   GET /api/analytics/hub/:hubId
// @access  Private
exports.getHubAnalytics = async (req, res, next) => {
    try {
        const hub = await Hub.findOne({ _id: req.params.hubId, user: req.user.id });
        if (!hub) {
            return res.status(404).json({ success: false, error: 'Hub not found' });
        }

        // Totals by event type
        const stats = await AnalyticsEvent.aggregate([
            { $match: { hub: hub._id } },
            {
                $group: {
                    _id: '$eventType',
                    count: { $sum: 1 }
                }
            }
        ]);

        // Device breakdown
        const deviceStats = await AnalyticsEvent.aggregate([
            { $match: { hub: hub._id, eventType: 'visit' } },
            {
                $group: {
                    _id: '$metadata.userAgent',
                    count: { $sum: 1 }
                }
            }
        ]);

        // 7-day historical data for charts
        const sevenDaysAgo = new Date();
        sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);
        sevenDaysAgo.setHours(0, 0, 0, 0);

        const historicalData = await AnalyticsEvent.aggregate([
            { 
                $match: { 
                    hub: hub._id, 
                    createdAt: { $gte: sevenDaysAgo } 
                } 
            },
            {
                $group: {
                    _id: {
                        date: { $dateToString: { format: "%Y-%m-%d", date: "$createdAt" } },
                        eventType: "$eventType"
                    },
                    count: { $sum: 1 }
                }
            },
            {
                $group: {
                    _id: "$_id.date",
                    events: {
                        $push: {
                            type: "$_id.eventType",
                            count: "$count"
                        }
                    }
                }
            },
            { $sort: { _id: 1 } }
        ]);

        // Transform to chart-friendly format
        const chartData = historicalData.map(day => {
            const views = day.events.find(e => e.type === 'visit')?.count || 0;
            const clicks = day.events.find(e => e.type === 'click')?.count || 0;
            const ctr = views > 0 ? ((clicks / views) * 100).toFixed(1) : 0;
            
            // Format date for display
            const date = new Date(day._id);
            const today = new Date();
            const isToday = date.toDateString() === today.toDateString();
            const displayName = isToday ? 'Today' : date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });

            return {
                name: displayName,
                date: day._id,
                views,
                uniqueViews: Math.ceil(views * 0.8), // Approximate unique (real implementation would track IPs)
                clicks,
                uniqueClicks: Math.ceil(clicks * 0.7),
                ctr: parseFloat(ctr)
            };
        });

        res.status(200).json({ success: true, data: { stats, deviceStats, chartData } });
    } catch (err) {
        res.status(400).json({ success: false, error: err.message });
    }
};

// @desc    Get detailed hub analytics with device, traffic, and location breakdowns
// @route   GET /api/analytics/hub/:hubId/detailed
// @access  Private
exports.getDetailedHubAnalytics = async (req, res, next) => {
    try {
        const hub = await Hub.findOne({ _id: req.params.hubId, user: req.user.id });
        if (!hub) {
            return res.status(404).json({ success: false, error: 'Hub not found' });
        }

        // Parse date range from query params
        const { range = '7days' } = req.query;
        let startDate = new Date();
        
        switch (range) {
            case 'today':
                startDate.setHours(0, 0, 0, 0);
                break;
            case '7days':
                startDate.setDate(startDate.getDate() - 7);
                startDate.setHours(0, 0, 0, 0);
                break;
            case '30days':
                startDate.setDate(startDate.getDate() - 30);
                startDate.setHours(0, 0, 0, 0);
                break;
            default:
                startDate.setDate(startDate.getDate() - 7);
                startDate.setHours(0, 0, 0, 0);
        }

        // Fetch all events in date range
        const events = await AnalyticsEvent.find({
            hub: hub._id,
            createdAt: { $gte: startDate }
        });

        // Calculate totals
        const visits = events.filter(e => e.eventType === 'visit').length;
        const clicks = events.filter(e => e.eventType === 'click').length;

        // Device breakdown from userAgent
        const deviceCounts = {};
        events.filter(e => e.eventType === 'visit').forEach(event => {
            const device = parseDeviceType(event.metadata?.userAgent);
            deviceCounts[device] = (deviceCounts[device] || 0) + 1;
        });

        const totalDevices = Object.values(deviceCounts).reduce((sum, c) => sum + c, 0);
        const deviceData = Object.entries(deviceCounts).map(([name, count]) => ({
            name,
            value: totalDevices > 0 ? Math.round((count / totalDevices) * 100) : 0,
            count
        })).sort((a, b) => b.count - a.count);

        // Traffic sources from referer
        const trafficCounts = {};
        events.filter(e => e.eventType === 'visit').forEach(event => {
            const source = parseReferrerDomain(event.metadata?.referer);
            trafficCounts[source] = (trafficCounts[source] || 0) + 1;
        });

        const totalTraffic = Object.values(trafficCounts).reduce((sum, c) => sum + c, 0);
        const trafficData = Object.entries(trafficCounts).map(([name, count]) => ({
            name,
            value: totalTraffic > 0 ? Math.round((count / totalTraffic) * 100) : 0,
            count
        })).sort((a, b) => b.count - a.count).slice(0, 6);

        // Location breakdown from country
        const locationCounts = {};
        events.filter(e => e.eventType === 'visit').forEach(event => {
            const country = event.metadata?.country || 'Unknown';
            locationCounts[country] = (locationCounts[country] || 0) + 1;
        });

        const totalLocations = Object.values(locationCounts).reduce((sum, c) => sum + c, 0);
        const countryData = Object.entries(locationCounts).map(([name, count]) => ({
            name,
            value: totalLocations > 0 ? Math.round((count / totalLocations) * 100) : 0,
            count
        })).sort((a, b) => b.count - a.count).slice(0, 5);

        // Historical data for the chart
        const chartData = [];
        const dayCount = range === 'today' ? 1 : range === '30days' ? 30 : 7;
        
        for (let i = dayCount - 1; i >= 0; i--) {
            const date = new Date();
            date.setDate(date.getDate() - i);
            date.setHours(0, 0, 0, 0);
            const nextDate = new Date(date);
            nextDate.setDate(nextDate.getDate() + 1);

            const dayEvents = events.filter(e => {
                const eventDate = new Date(e.createdAt);
                return eventDate >= date && eventDate < nextDate;
            });

            const dayViews = dayEvents.filter(e => e.eventType === 'visit').length;
            const dayClicks = dayEvents.filter(e => e.eventType === 'click').length;
            const ctr = dayViews > 0 ? ((dayClicks / dayViews) * 100).toFixed(1) : 0;

            const today = new Date();
            const isToday = date.toDateString() === today.toDateString();
            const displayName = isToday ? 'Today' : date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });

            chartData.push({
                name: displayName,
                date: date.toISOString().split('T')[0],
                views: dayViews,
                uniqueViews: Math.ceil(dayViews * 0.8),
                clicks: dayClicks,
                uniqueClicks: Math.ceil(dayClicks * 0.7),
                ctr: parseFloat(ctr)
            });
        }

        res.status(200).json({
            success: true,
            data: {
                summary: {
                    views: visits,
                    clicks,
                    ctr: visits > 0 ? ((clicks / visits) * 100).toFixed(2) : '0.00'
                },
                deviceData,
                trafficData,
                countryData,
                chartData
            }
        });
    } catch (err) {
        res.status(400).json({ success: false, error: err.message });
    }
};

// @desc    Get link-level analytics
// @route   GET /api/analytics/link/:linkId
// @access  Private
exports.getLinkAnalytics = async (req, res, next) => {
    try {
        const link = await Link.findById(req.params.linkId).populate('hub');
        if (!link || link.hub.user.toString() !== req.user.id) {
            return res.status(404).json({ success: false, error: 'Link not found' });
        }

        const stats = await AnalyticsEvent.aggregate([
            { $match: { link: link._id } },
            {
                $group: {
                    _id: '$eventType',
                    count: { $sum: 1 }
                }
            }
        ]);

        res.status(200).json({ success: true, data: stats });
    } catch (err) {
        res.status(400).json({ success: false, error: err.message });
    }
};
// @desc    Track an analytics event (visit or click)
// @route   POST /api/analytics/track
// @access  Public
exports.trackEvent = async (req, res, next) => {
    try {
        const { eventType, hubId, linkId, metadata } = req.body;

        const event = await AnalyticsEvent.create({
            hub: hubId,
            link: linkId,
            eventType,
            metadata: {
                ...metadata,
                ip: req.ip,
                userAgent: req.get('User-Agent'),
                referer: req.get('Referer') || 'direct'
            }
        });

        // Increment counts in models for real-time display
        if (eventType === 'click' && linkId) {
            await Link.findByIdAndUpdate(linkId, { $inc: { 'stats.clicks': 1 } });
        }

        res.status(201).json({ success: true, data: event });
    } catch (err) {
        res.status(400).json({ success: false, error: err.message });
    }
};
