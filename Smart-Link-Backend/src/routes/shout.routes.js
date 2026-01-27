const express = require('express');
const { getShouts, getMyShouts, createShout, likeShout, boostShout } = require('../controllers/shoutController');
const { protect } = require('../middleware/auth');

const router = express.Router();

router.get('/', getShouts);
router.get('/me', protect, getMyShouts);
router.post('/', protect, createShout);
router.put('/:id/like', protect, likeShout);
router.put('/:id/boost', protect, boostShout);

module.exports = router;
