const express = require('express');
const cors = require('cors');
const apiRoutes = require('./routes/apiRoutes');

const app = express();

// 1. SECURITY & CORS CONFIGURATION

const corsOptions = {
    origin: process.env.NODE_ENV === 'production' 
        ? ['https://your-frontend-domain.com'] 
        : '*',                                 
    methods: ['GET', 'POST', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization'],
    optionsSuccessStatus: 200 
};
app.use(cors(corsOptions));

// 2. PAYLOAD PROCESSING
app.use(express.json({ limit: '100kb' }));

// 3. ROUTE MOUNTING
app.use('/api/v1', apiRoutes);

// 4. UNMATCHED ROUTE HANDLER (404)
app.use((req, res, next) => {
    res.status(404).json({
        status: 'fail',
        message: `Can't find ${req.originalUrl} on this server.`
    });
});

// 5. GLOBAL ERROR HANDLING MIDDLEWARE
app.use((err, req, res, next) => {
    console.error('...[Server Error]', err.stack);

    const statusCode = err.statusCode || 500;
    const status = err.status || 'error';

    res.status(statusCode).json({
        status: status,
        message: process.env.NODE_ENV === 'production' 
            ? 'Something went wrong on the server.' 
            : err.message
    });
});

module.exports = app;