const express = require('express');
const router = express.Router();

const User = require('../model/User');
const Employee = require('../model/Employee');

const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');


// 🔹 REGISTER
router.post('/register', async (req, res) => {
    const { username, password, role } = req.body;

    try {
        const hashedPassword = await bcrypt.hash(password, 10);

        const user = new User({
            username,
            password: hashedPassword,
            role
        });

        await user.save();

        // 🔥 AUTO CREATE EMPLOYEE
        if (role === "EMPLOYEE") {
            const employee = new Employee({
                userId: user._id,
                name: username,
                email: username + "@mail.com",
                position: "Employee"
            });

            await employee.save();
        }

        res.json({ message: "User registered successfully" });

    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});


// 🔹 LOGIN
router.post('/login', async (req, res) => {
    const { username, password } = req.body;

    try {
        const user = await User.findOne({ username });

        if (!user) {
            return res.status(400).json({ message: "User not found" });
        }

        const isMatch = await bcrypt.compare(password, user.password);

        if (!isMatch) {
            return res.status(400).json({ message: "Invalid password" });
        }

        const token = jwt.sign(
            { id: user._id, role: user.role },
            "secretkey",
            { expiresIn: "1h" }
        );

        res.json({ token, role: user.role });

    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});


module.exports = router;