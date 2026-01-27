const express = require('express');
const { updateLink, deleteLink, reorderLinks } = require('../controllers/hubController');
const { protect } = require('../middleware/auth');

const router = express.Router();

router.use(protect);

router.put('/reorder', reorderLinks);

router.route('/:id')
    .put(updateLink)
    .delete(deleteLink);

module.exports = router;
