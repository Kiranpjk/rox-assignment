const { Store, Rating, User } = require('../models');
const { Op } = require('sequelize');

exports.listStores = async (req, res) => {
    try {
        const userId = req.user.id;
        const { search, sortBy, order } = req.query;

        const where = {};
        if (search) {
            where[Op.or] = [
                { name: { [Op.iLike]: `%${search}%` } },
                { address: { [Op.iLike]: `%${search}%` } }
            ];
        }

        // Fetch stores including specific user's rating
        // This is a bit tricky with Sequelize basic.
        // Easiest is to fetch all stores, then fetch all ratings by this user, and map them.
        
        const stores = await Store.findAll({
            where,
            order: [[sortBy || 'name', order || 'ASC']],
            raw: true // Get plain objects
        });

        const userRatings = await Rating.findAll({
            where: { userId },
            attributes: ['storeId', 'rating']
        });

        const ratingMap = {};
        userRatings.forEach(r => {
            ratingMap[r.storeId] = r.rating;
        });

        const result = stores.map(store => ({
            ...store,
            myRating: ratingMap[store.id] || null
        }));

        res.json(result);

    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Error fetching stores' });
    }
};

exports.getMyStore = async (req, res) => {
    try {
        const userId = req.user.id;
        // Assuming user is owner
        const store = await Store.findOne({ 
            where: { ownerId: userId },
            include: [{
                model: Rating,
                as: 'ratings',
                include: [{ model: User, as: 'user', attributes: ['name', 'email'] }]
            }]
        });

        if (!store) return res.status(404).json({ message: 'Store not found for this user' });

        res.json(store);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Error fetching store details' });
    }
};
