const express = require('express');
const cors = require('cors');
require('dotenv').config();

const connectDB = require('./config/db');

const app = express();

// Middleware
app.use(express.json());
app.use(cors());

// DB Connection
connectDB();

// Routes
app.use('/users', require('./routes/userRoutes'));
app.use('/auth', require('./routes/authRoutes'));

app.listen(5000, () => {
    console.log("Server running on port 5000");
});