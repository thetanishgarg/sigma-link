const express = require('express');
const { resolveHub, trackClick } = require('../controllers/publicController');

const router = express.Router();

router.get('/hubs/:slug', resolveHub);
router.post('/links/:id/click', trackClick);
router.post('/leads', require('../controllers/publicController').captureLead);

module.exports = router;
