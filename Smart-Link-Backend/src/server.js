require('dotenv').config();
const express = require('express');
const cors = require('cors');
const morgan = require('morgan');
const connectDB = require('./config/db');

// Connect to Database
connectDB();

const app = express();

// Middleware
app.use((req, res, next) => {
    console.log(`[Request] ${req.method} ${req.url}`);
    next();
});
app.use(cors({
    origin: '*', 
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization', 'Accept']
}));
app.use(express.json({ limit: '50mb' }));
app.use(express.urlencoded({ limit: '50mb', extended: true }));
if (process.env.NODE_ENV === 'development') {
    app.use(morgan('dev'));
}

// Routes
app.use('/api/auth', require('./routes/auth.routes.js'));
app.use('/api/hubs', require('./routes/hub.routes.js'));
app.use('/api/links', require('./routes/link.routes.js'));
app.use('/api/rules', require('./routes/rule.routes.js'));
app.use('/api/public', require('./routes/public.routes.js'));
app.use('/api/analytics', require('./routes/analytics.routes.js'));
app.use('/api/collections', require('./routes/collection.routes.js'));
app.use('/api/shouts', require('./routes/shout.routes.js'));
app.use('/api/ai', require('./routes/ai.routes.js'));
app.use('/api/leads', require('./routes/lead.routes.js'));
app.use('/api/agency', require('./routes/agency.routes.js'));
app.use('/api/shop', require('./routes/shop.routes.js'));
app.use('/api/planner', require('./routes/planner.routes.js'));

app.get('/', (req, res) => {
    res.json({ message: 'Welcome to Smart Link Hub API' });
});

// Global error handler
app.use((err, req, res, next) => {
    console.error(`[Error] ${req.method} ${req.url}:`, err);
    
    // Mongoose validation error
    if (err.name === 'ValidationError') {
        const message = Object.values(err.errors).map(val => val.message);
        return res.status(400).json({ success: false, error: message.join(', ') });
    }

    // Mongoose duplicate key
    if (err.code === 11000 || err.code === '11000' || (err.message && err.message.includes('E11000'))) {
        return res.status(400).json({ success: false, error: 'Duplicate field value entered' });
    }

    res.status(err.statusCode || 500).json({ 
        success: false, 
        error: err.message || 'Server Error' 
    });
});

// Port configuration
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server running in ${process.env.NODE_ENV} mode on port ${PORT}`);
});
