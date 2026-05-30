require('dotenv').config();
const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const connectDB = require('./config/db');
const { connectRedis } = require('./config/redis');
const { rateLimiter } = require('./middlewares/rateLimiter');
const homeRoutes = require('./routes/homeRoute');

const app = express();
const PORT = process.env.PORT || 3000;

connectDB();
connectRedis();
app.use(helmet());
app.use(cors());
app.use(express.json());
app.use(rateLimiter);


app.use('/api/home', homeRoutes);


app.use((err, req, res, next) => {
    console.error(`Error: ${err.message}`, err.stack);
    res.status(err.status || 500).json({
        success: false,
        message: err.message || 'Internal Server Error'
    });
});

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});

module.exports = app;
