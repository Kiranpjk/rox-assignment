module.exports = (sequelize, DataTypes) => {
    const Rating = sequelize.define('Rating', {
        rating: {
            type: DataTypes.INTEGER,
            allowNull: false,
            validate: {
                min: 1,
                max: 5
            }
        },
        review: { // detailed review is optional, not strictly requested but good to have. Request says "submit ratings".
             type: DataTypes.TEXT,
             allowNull: true
        }
    });

    return Rating;
};
