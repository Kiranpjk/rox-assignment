const { Rating, Store } = require('../models');

exports.submitRating = async (req, res) => {
    try {
        const { storeId, rating } = req.body;
        const userId = req.user.id;

        if (rating < 1 || rating > 5) return res.status(400).json({ message: 'Rating must be 1-5' });

        // Upsert rating
        const [existingRating, created] = await Rating.findOrCreate({
            where: { userId, storeId },
            defaults: { rating }
        });

        if (!created) {
            existingRating.rating = rating;
            await existingRating.save();
        }

        // Update Store Average Rating
        // Calculate new average
        const ratings = await Rating.findAll({ where: { storeId } });
        const total = ratings.reduce((acc, curr) => acc + curr.rating, 0);
        const avg = total / ratings.length;

        await Store.update({ rating: avg }, { where: { id: storeId } });

        res.json({ message: 'Rating submitted successfully', currentRating: rating, storeAverage: avg });

    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Error submitting rating' });
    }
};
