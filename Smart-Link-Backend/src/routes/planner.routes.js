const express = require('express');
const { getPosts, createPost, deletePost } = require('../controllers/plannerController');
const { protect } = require('../middleware/auth');

const router = express.Router();

router.use(protect);

router.route('/')
    .get(getPosts)
    .post(createPost);

router.route('/:id')
    .delete(deletePost);

module.exports = router;
