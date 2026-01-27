const jwt = require('jsonwebtoken');
const User = require('../models/User');
const Hub = require('../models/Hub');
const Link = require('../models/Link');

// @desc    Register user
// @route   POST /api/auth/register
// @access  Public
exports.register = async (req, res, next) => {
    try {
        const { name, email, password, links, selectedPlatforms, bio, profileTitle } = req.body;

        // Create user
        const user = await User.create({
            name,
            email,
            password
        });

        // Create default Hub
        const hub = await Hub.create({
            user: user._id,
            slug: email.split('@')[0] + Math.floor(Math.random() * 1000), // Ensure unique slug
            title: profileTitle || name,
            description: bio || "Welcome to my Sigma.Link",
            theme: {
                backgroundType: 'color',
                backgroundColor: '#ffffff',
                buttonStyle: 'fill-rounded',
                font: 'inter'
            }
        });

        // Create Links if provided
        if (links && typeof links === 'object') {
            const linkPromises = [];
            // Iterate over ALL keys in links object to match everything user entered
            const platforms = Object.keys(links);
            
            for (const platform of platforms) {
                 const url = links[platform];
                 if (url) {
                     linkPromises.push(Link.create({
                         user: user._id,
                         hub: hub._id,
                         label: platform === 'customWebsite' ? 'Website' : platform.charAt(0).toUpperCase() + platform.slice(1), 
                         url: url.startsWith('http') ? url : `https://${url}`, // Ensure protocol
                         icon: platform === 'customWebsite' ? 'website' : platform, 
                         isActive: true,
                         type: 'url'
                     }));
                 }
            }
            if (linkPromises.length > 0) {
                await Promise.all(linkPromises);
            }
        }

        sendTokenResponse(user, 201, res);
    } catch (err) {
        res.status(400).json({ success: false, error: err.message });
    }
};

// Login user
exports.login = async (req, res, next) => {
    try {
        const { email, password } = req.body;

        // Validate email & password
        if (!email || !password) {
            return res.status(400).json({ success: false, error: 'Please provide an email and password' });
        }

        // Check for user
        const user = await User.findOne({ email }).select('+password');

        if (!user) {
            return res.status(401).json({ success: false, error: 'Invalid credentials' });
        }

        // Check if password matches
        const isMatch = await user.matchPassword(password);

        if (!isMatch) {
            return res.status(401).json({ success: false, error: 'Invalid credentials' });
        }

        sendTokenResponse(user, 200, res);
    } catch (err) {
        res.status(400).json({ success: false, error: err.message });
    }
};

// Get current logged in user
exports.getMe = async (req, res, next) => {
    try {
        const user = await User.findById(req.user.id);
        res.status(200).json({ success: true, data: user });
    } catch (err) {
        res.status(400).json({ success: false, error: err.message });
    }
};

// Update user details
exports.updateDetails = async (req, res, next) => {
    try {
        const fieldsToUpdate = {};
        if (req.body.name) fieldsToUpdate.name = req.body.name;
        if (req.body.email) fieldsToUpdate.email = req.body.email;
        // bio and avatar are not in User schema, but if they were added later, this would support them safely
        if (req.body.bio) fieldsToUpdate.bio = req.body.bio;
        if (req.body.avatar) fieldsToUpdate.avatar = req.body.avatar;

        const user = await User.findByIdAndUpdate(req.user.id, fieldsToUpdate, {
            new: true,
            runValidators: true
        });

        res.status(200).json({
            success: true,
            data: user
        });
    } catch (err) {
        res.status(400).json({ success: false, error: err.message });
    }
};

// Get token from model, create cookie and send response
const sendTokenResponse = (user, statusCode, res) => {
    // Create token
    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, {
        expiresIn: '30d'
    });

    res.status(statusCode).json({
        success: true,
        token,
        user: {
            id: user._id,
            name: user.name,
            email: user.email,
            avatar: user.avatar,
            bio: user.bio,
            following: user.following
        }
    });
};
