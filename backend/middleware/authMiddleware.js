const jwt = require('jsonwebtoken');
const { User } = require('../models');

const authenticateToken = (req, res, next) => {
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1];

    if (!token) return res.status(401).json({ message: 'Access Denied: No Token Provided!' });

    jwt.verify(token, process.env.JWT_SECRET, async (err, user) => {
        if (err) return res.status(403).json({ message: 'Invalid Token' });
        
        try {
             // Optional: Fetch fresh user from DB to ensure role hasn't changed
             const loadedUser = await User.findByPk(user.id);
             if (!loadedUser) return res.status(404).json({ message: 'User not found' });
             
             req.user = loadedUser;
             next();
        } catch (error) {
            res.status(500).json({ message: 'Internal Server Error' });
        }
    });
};

const authorizeRoles = (...roles) => {
    return (req, res, next) => {
        if (!roles.includes(req.user.role)) {
            return res.status(403).json({ message: `Role (${req.user.role}) is not allowed to access this resource` });
        }
        next();
    };
};

module.exports = { authenticateToken, authorizeRoles };
