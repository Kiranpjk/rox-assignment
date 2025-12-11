const { User, Store, Rating } = require('../models');
const bcrypt = require('bcryptjs');
const { Op } = require('sequelize');

// Helper functions (could be shared but keeping simple)
const validatePassword = (password) => {
    if (password.length < 8 || password.length > 16) return false;
    if (!/[A-Z]/.test(password)) return false;
    if (!/[!@#$%^&*(),.?":{}|<>]/.test(password)) return false;
    return true;
};

exports.addUser = async (req, res) => {
    try {
        const { name, email, password, address, role } = req.body;

        if (!name) return res.status(400).json({ message: 'Name is required' });
        if (!email) return res.status(400).json({ message: 'Email required' });
        if (!validatePassword(password)) return res.status(400).json({ message: 'Invalid password format' });
        if (address && address.length > 400) return res.status(400).json({ message: 'Address too long' });

        const exists = await User.findOne({ where: { email } });
        if (exists) return res.status(400).json({ message: 'Email exists' });

        const hashedPassword = await bcrypt.hash(password, 10);
        const user = await User.create({ name, email, password: hashedPassword, address, role });

        res.status(201).json({ message: 'User created', user });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Error creating user' });
    }
};

exports.addStore = async (req, res) => {
    try {
        const { name, email, address, ownerId } = req.body;
        // Basic validations
        if (!name || !email) return res.status(400).json({ message: 'Name and Email required' });
        
        // If ownerId is provided, check if user exists and is store_owner?
        // Requirement doesn't strictly say validation on role, but good practice.
        
        // Sanitize ownerId: if empty string or unprovided, set to null
        const sanitizedOwnerId = ownerId ? ownerId : null;
        
        const store = await Store.create({ name, email, address, ownerId: sanitizedOwnerId });
        res.status(201).json({ message: 'Store created', store });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Error creating store' });
    }
};

exports.getDashboardStats = async (req, res) => {
    try {
        const totalUsers = await User.count();
        const totalStores = await Store.count();
        const totalRatings = await Rating.count();
        res.json({ totalUsers, totalStores, totalRatings });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Error fetching stats' });
    }
};

exports.getUsers = async (req, res) => {
    try {
        const { search, role, sortBy, order } = req.query;
        
        const where = {};
        if (role) where.role = role;
        if (search) {
            where[Op.or] = [
                { name: { [Op.iLike]: `%${search}%` } },
                { email: { [Op.iLike]: `%${search}%` } },
                { address: { [Op.iLike]: `%${search}%` } }
            ];
        }

        const users = await User.findAll({
            where,
            include: [{ 
                model: Store, 
                as: 'store',
                attributes: ['rating'] // "If the user is a Store Owner, their Rating should also be displayed."
            }],
            order: [[sortBy || 'createdAt', order || 'DESC']]
        });

        res.json(users);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Error fetching users' });
    }
};

exports.getStores = async (req, res) => {
    try {
        const { search, sortBy, order } = req.query;
        // Requirement: "Can view a list of stores... with Name, Email, Address, Rating"
        // Also: "Can apply filters on all listings based on Name, Address" (Wait, filter applies to USERS list for Name, Email, Address, Role. For Stores? "Can view a list of stores... Can apply filters on all listings". Okay.)

        const where = {};
        if (search) {
             where[Op.or] = [
                { name: { [Op.iLike]: `%${search}%` } },
                { address: { [Op.iLike]: `%${search}%` } }
            ];
        }

        const stores = await Store.findAll({
            where,
            order: [[sortBy || 'createdAt', order || 'DESC']]
        });

        res.json(stores);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Error fetching stores' });
    }
};
