const express = require('express');
const { getHubAnalytics, getDetailedHubAnalytics, getLinkAnalytics, trackEvent } = require('../controllers/analyticsController');
const { protect } = require('../middleware/auth');

const router = express.Router();

router.post('/track', trackEvent); // Public route for tracking

router.use(protect);

router.get('/hub/:hubId', getHubAnalytics);
router.get('/hub/:hubId/detailed', getDetailedHubAnalytics);
router.get('/link/:linkId', getLinkAnalytics);

module.exports = router;

