const useragent = require('useragent');
const geoip = require('geoip-lite');

class RuleEngine {
    /**
     * Evaluate rules for a given visitor context
     * @param {Array} rules - List of rules for the hub
     * @param {Object} context - Visitor context (req object or parsed metadata)
     * @returns {Object} { linkActions: Map<linkId, action> }
     */
    static evaluate(rules, context) {
        const linkActions = new Map();

        // Sort rules by priority (if we had a priority field, for now just evaluate all)
        rules.forEach(rule => {
            if (!rule.isActive) return;

            let isMatch = false;

            switch (rule.type) {
                case 'time':
                    isMatch = this.evaluateTimeRule(rule.condition);
                    break;
                case 'device':
                    isMatch = this.evaluateDeviceRule(rule.condition, context.userAgent);
                    break;
                case 'location':
                    isMatch = this.evaluateLocationRule(rule.condition, context.ip);
                    break;
                case 'performance':
                    isMatch = this.evaluatePerformanceRule(rule.condition, rule.link);
                    break;
            }

            if (isMatch) {
                // Determine the action for this link
                // Multiple rules might apply to the same link; last one wins or we implement priority
                linkActions.set(rule.link.toString(), {
                    action: rule.action,
                    priorityAdjustment: rule.priorityAdjustment
                });
            }
        });

        return linkActions;
    }

    static evaluateTimeRule(condition) {
        const now = new Date();
        const currentTime = now.getHours() * 100 + now.getMinutes(); // e.g. 1430 for 2:30 PM
        const currentDay = now.getDay(); // 0 (Sun) to 6 (Sat)

        const start = parseInt(condition.startTime.replace(':', ''));
        const end = parseInt(condition.endTime.replace(':', ''));

        const isTimeMatch = currentTime >= start && currentTime <= end;
        const isDayMatch = condition.days ? condition.days.includes(currentDay) : true;

        return isTimeMatch && isDayMatch;
    }

    static evaluateDeviceRule(condition, uaString) {
        const agent = useragent.parse(uaString);
        const deviceType = condition.deviceType; // 'mobile', 'tablet', 'desktop'

        if (deviceType === 'mobile') {
            return agent.device.family !== 'Other' || agent.os.family === 'iOS' || agent.os.family === 'Android';
        }
        if (deviceType === 'desktop') {
            return agent.device.family === 'Other' && !['iOS', 'Android'].includes(agent.os.family);
        }

        return false;
    }

    static evaluateLocationRule(condition, ip) {
        const geo = geoip.lookup(ip);
        if (!geo) return false;

        if (condition.country && condition.country !== geo.country) {
            return false;
        }

        if (condition.city && condition.city !== geo.city) {
            return false;
        }

        return true;
    }

    static evaluatePerformanceRule(condition, link) {
        const threshold = condition.threshold || 0.1;
        const metric = condition.metric || 'ctr';

        if (metric === 'ctr') {
            return link.stats.ctr >= threshold;
        }

        if (metric === 'clicks') {
            return link.stats.clicks >= (condition.clickThreshold || 100);
        }

        return false;
    }
}

module.exports = RuleEngine;
