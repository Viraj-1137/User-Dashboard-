const express = require('express');
const cors = require('cors');
const PORT = process.env.PORT || 5000;


require('dotenv').config();

const connectDB = require('./config/db');


const app = express();

// Middleware
app.use(express.json());

app.use(cors({
    origin: "*"
}));

// DB Connection
connectDB();

// Routes
app.get('/', (req, res) => {
    res.send('API is running');
});
app.use('/users', require('./routes/userRoutes'));
app.use('/auth', require('./routes/authRoutes'));

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});



