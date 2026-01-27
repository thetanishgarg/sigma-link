const PlannerPost = require('../models/PlannerPost');

// @desc    Get all posts
// @route   GET /api/planner
// @access  Private
exports.getPosts = async (req, res, next) => {
    try {
        const posts = await PlannerPost.find({ user: req.user.id }).sort('scheduledDate');
        res.status(200).json({ success: true, count: posts.length, data: posts });
    } catch (err) {
        res.status(400).json({ success: false, error: err.message });
    }
};

// @desc    Create/Schedule post
// @route   POST /api/planner
// @access  Private
exports.createPost = async (req, res, next) => {
    try {
        req.body.user = req.user.id;
        const post = await PlannerPost.create(req.body);
        res.status(201).json({ success: true, data: post });
    } catch (err) {
        res.status(400).json({ success: false, error: err.message });
    }
};

// @desc    Delete post
// @route   DELETE /api/planner/:id
// @access  Private
exports.deletePost = async (req, res, next) => {
    try {
        const post = await PlannerPost.findOne({ _id: req.params.id, user: req.user.id });
        if (!post) {
            return res.status(404).json({ success: false, error: 'Post not found' });
        }
        await post.deleteOne();
        res.status(200).json({ success: true, data: {} });
    } catch (err) {
        res.status(400).json({ success: false, error: err.message });
    }
};
