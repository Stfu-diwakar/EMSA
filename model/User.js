const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
    username: String,
    password: String,
    role: {
        type: String,
        enum: ['ADMIN', 'EMPLOYEE'],
        default: 'EMPLOYEE'
    }
});

module.exports = mongoose.model('User', userSchema);