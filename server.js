const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const authRoutes = require('./routes/authRoutes');
const employeeRoutes = require('./routes/employeeRoutes');

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static('public'));

// Routes
app.use('/auth', authRoutes);
app.use('/employees', employeeRoutes);

// DB Connection
mongoose.connect('mongodb://127.0.0.1:27017/ems')
.then(() => console.log("MongoDB Connected"))
.catch(err => console.log(err));

// Start Server
app.listen(3000, () => {
    console.log("Server running on http://localhost:3000");
});