const express = require('express');
const { askAI, generateShout } = require('../controllers/aiController');
const { protect } = require('../middleware/auth');

const router = express.Router();

router.post('/ask', protect, askAI);
router.post('/generate-shout', protect, generateShout);
router.post('/rewrite-bio', protect, require('../controllers/aiController').rewriteBio);

module.exports = router;
