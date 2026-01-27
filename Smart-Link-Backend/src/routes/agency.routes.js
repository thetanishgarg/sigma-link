const express = require('express');
const { getAgencyData, createCampaign } = require('../controllers/agencyController');
const { protect } = require('../middleware/auth');

const router = express.Router();

router.use(protect);

router.get('/', getAgencyData);
router.post('/campaigns', createCampaign);

module.exports = router;
