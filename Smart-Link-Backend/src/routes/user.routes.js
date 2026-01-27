const express = require('express');
const { getPublicUsers, followUser } = require('../controllers/userController');

const { protect } = require('../middleware/auth');

const router = express.Router();

router.get('/public', getPublicUsers);
router.post('/follow/:id', protect, followUser);

module.exports = router;
