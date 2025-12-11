module.exports = (sequelize, DataTypes) => {
    const Store = sequelize.define('Store', {
        name: {
            type: DataTypes.STRING,
            allowNull: false
        },
        email: {
            type: DataTypes.STRING,
            allowNull: false
        },
        address: {
            type: DataTypes.STRING,
            validate: {
                len: [0, 400]
            }
        },
        rating: {
            type: DataTypes.FLOAT,
            defaultValue: 0
        },
        ownerId: {
            type: DataTypes.INTEGER,
            allowNull: true, // Can be null if not yet assigned or admin created it without owner
            references: {
                model: 'Users', // Table name
                key: 'id'
            }
        }
    });

    return Store;
};
