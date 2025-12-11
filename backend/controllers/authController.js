const { User } = require('../models');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

// Helper for password validation
const validatePassword = (password) => {
    // 8-16 chars, at least 1 uppercase, 1 special char
    const regex = /^(?=.*[A-Z])(?=.*[!@#$&*])(?=.*[0-9].*)(?=.*[a-z].*).{8,16}$/;
    // Simplified regex: At least 1 Upper, 1 Special. Length 8-16.
    // The previous regex was a bit strict. Let's make it simpler as per requirement.
    // "8-16 characters, must include at least one uppercase letter and one special character."
    if (password.length < 8 || password.length > 16) return false;
    if (!/[A-Z]/.test(password)) return false;
    if (!/[!@#$%^&*(),.?":{}|<>]/.test(password)) return false;
    return true;
};

exports.signup = async (req, res) => {
    try {
        const { name, email, password, address, role } = req.body;

        // Validations
        if (!name) {
            return res.status(400).json({ message: 'Name is required.' });
        }
        if (!email) {
            return res.status(400).json({ message: 'Email is required.' });
        }
        if (!validatePassword(password)) {
            return res.status(400).json({ message: 'Password must be 8-16 characters, with at least 1 uppercase and 1 special character.' });
        }
        if (address && address.length > 400) {
            return res.status(400).json({ message: 'Address must be less than 400 characters.' });
        }

        const existingUser = await User.findOne({ where: { email } });
        if (existingUser) return res.status(400).json({ message: 'Email already exists.' });

        const hashedPassword = await bcrypt.hash(password, 10);

        const user = await User.create({
            name,
            email,
            password: hashedPassword,
            address,
            role: role || 'normal_user' 
        });

        const token = jwt.sign({ id: user.id, role: user.role }, process.env.JWT_SECRET, { expiresIn: '1d' });

        res.status(201).json({ 
            message: 'User registered successfully', 
            token, 
            user: { id: user.id, name: user.name, email: user.email, role: user.role } 
        });

    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Internal server error' });
    }
};

exports.login = async (req, res) => {
    try {
        const { email, password } = req.body;
        
        const user = await User.findOne({ where: { email } });
        if (!user) return res.status(400).json({ message: 'Invalid email or password' });

        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) return res.status(400).json({ message: 'Invalid email or password' });

        const token = jwt.sign({ id: user.id, role: user.role }, process.env.JWT_SECRET, { expiresIn: '1d' });

        res.json({ 
            message: 'Login successful', 
            token, 
            user: { id: user.id, name: user.name, email: user.email, role: user.role } 
        });

    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Internal server error' });
    }
};

exports.changePassword = async (req, res) => {
    try {
        const { oldPassword, newPassword } = req.body;
        const userId = req.user.id;

        if (!validatePassword(newPassword)) {
            return res.status(400).json({ message: 'New password must be 8-16 characters, with at least 1 uppercase and 1 special character.' });
        }

        const user = await User.findByPk(userId);
        const isMatch = await bcrypt.compare(oldPassword, user.password);
        if (!isMatch) return res.status(400).json({ message: 'Incorrect old password' });

        const hashedPassword = await bcrypt.hash(newPassword, 10);
        user.password = hashedPassword;
        await user.save();

        res.json({ message: 'Password updated successfully' });

    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Internal server error' });
    }
};
