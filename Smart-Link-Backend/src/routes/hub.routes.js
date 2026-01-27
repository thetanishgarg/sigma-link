const express = require('express');
const {
    getHubs,
    getHub,
    createHub,
    updateHub,
    deleteHub,
    addLink,
    getLinks,
    updateLink,
    deleteLink,
    checkSlug
} = require('../controllers/hubController');
const { protect } = require('../middleware/auth');

const router = express.Router();

router.post('/check-slug', checkSlug);

router.use(protect);

router.route('/')
    .get(getHubs)
    .post(createHub);

router.route('/:id')
    .get(getHub)
    .put(updateHub)
    .delete(deleteHub);

// Links within a hub
router.route('/:hubId/links')
    .get(getLinks)
    .post(addLink);

// Direct link management (for update/delete)
// In a real app, you might want to separate these or use nested routes consistently.
// I'll add separate routes for direct link management for simplicity.
const collectionRouter = require('./collection.routes');

// Mount collection router
router.use('/:hubId/collections', collectionRouter);

module.exports = router;
