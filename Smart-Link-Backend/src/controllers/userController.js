const User = require('../models/User');

// @desc    Get public users for networking
// @route   GET /api/users/public
// @access  Public
exports.getPublicUsers = async (req, res, next) => {
    try {
        // Fetch users, excluding the current user if logged in (optional check)
        // For public endpoint, we just return everyone for now
        const users = await User.find({})
            .select('name email bio avatar followers following')
            .limit(20);

        // Transform for frontend
        const publicUsers = users.map(user => ({
            id: user._id,
            name: user.name,
            username: user.email.split('@')[0],
            bio: user.bio,
            avatar: user.avatar || `https://ui-avatars.com/api/?name=${user.name}&background=random`,
            mutuals: 0, // Complex to calc efficiently without aggregation, keeping 0 for now
            followersCount: user.followers ? user.followers.length : 0,
            linked: false // Frontend will check if 'following' includes this user
        }));

        res.status(200).json({ success: true, data: publicUsers });
    } catch (err) {
        res.status(500).json({ success: false, error: 'Server Error' });
    }
};

// @desc    Follow a user
// @route   POST /api/users/follow/:id
// @access  Private
exports.followUser = async (req, res, next) => {
    try {
        const userToFollow = await User.findById(req.params.id);
        const currentUser = await User.findById(req.user.id);

        if (!userToFollow || !currentUser) {
            return res.status(404).json({ success: false, error: 'User not found' });
        }

        if (currentUser.following.includes(req.params.id)) {
            // Unfollow
            currentUser.following = currentUser.following.filter(id => id.toString() !== req.params.id);
            userToFollow.followers = userToFollow.followers.filter(id => id.toString() !== req.user.id);
            await currentUser.save();
            await userToFollow.save();
            return res.status(200).json({ success: true, data: { linked: false } });
        } else {
            // Follow
            currentUser.following.push(req.params.id);
            userToFollow.followers.push(req.user.id);
            await currentUser.save();
            await userToFollow.save();
            return res.status(200).json({ success: true, data: { linked: true } });
        }

    } catch (err) {
        res.status(400).json({ success: false, error: err.message });
    }
};
