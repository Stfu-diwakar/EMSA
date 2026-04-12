const express = require('express');
const router = express.Router();

const Employee = require('../model/Employee');
const auth = require('../middleware/Auth');


// 🔹 GET LOGGED-IN EMPLOYEE PROFILE (MUST BE FIRST)
router.get('/me', auth, async (req, res) => {
    try {
        const employee = await Employee.findOne({ userId: req.user.id });

        if (!employee) {
            return res.json({ message: "No employee profile found" });
        }

        res.json(employee);

    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});


// 🔹 GET ALL EMPLOYEES (Admin only)
router.get('/', auth, async (req, res) => {
    try {
        if (req.user.role !== 'ADMIN') {
            return res.status(403).json({ message: "Access denied" });
        }

        const employees = await Employee.find();
        res.json(employees);

    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});


// 🔹 GET SINGLE EMPLOYEE BY ID (Admin only)
router.get('/me', auth, async (req, res) => {
    try {
        const employee = await Employee.findOne({ userId: req.user.id });

        if (!employee) {
            return res.json({ message: "No employee profile found" });
        }

        res.json(employee);

    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});


// 🔹 ADD EMPLOYEE (Admin only)
router.post('/', auth, async (req, res) => {
    try {
        if (req.user.role !== 'ADMIN') {
            return res.status(403).json({ message: "Access denied" });
        }

        const { name, email, position } = req.body;

        const employee = new Employee({
            userId: req.user.id, // ✅ IMPORTANT FIX
            name,
            email,
            position
        });

        await employee.save();
        res.json(employee);

    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});


// 🔹 UPDATE EMPLOYEE (Admin only)
router.put('/:id', auth, async (req, res) => {
    try {
        if (req.user.role !== 'ADMIN') {
            return res.status(403).json({ message: "Access denied" });
        }

        const updated = await Employee.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true }
        );

        if (!updated) {
            return res.status(404).json({ message: "Employee not found" });
        }

        res.json(updated);

    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});


// 🔹 DELETE EMPLOYEE (Admin only)
router.delete('/:id', auth, async (req, res) => {
    try {
        if (req.user.role !== 'ADMIN') {
            return res.status(403).json({ message: "Access denied" });
        }

        const deleted = await Employee.findByIdAndDelete(req.params.id);

        if (!deleted) {
            return res.status(404).json({ message: "Employee not found" });
        }

        res.json({ message: "Employee deleted successfully" });

    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});


module.exports = router;