const { Sequelize, DataTypes } = require('sequelize');
const dotenv = require('dotenv');

dotenv.config();

const sequelize = new Sequelize(
    process.env.DB_NAME,
    process.env.DB_USER,
    process.env.DB_PASS,
    {
        host: process.env.DB_HOST,
        port: process.env.DB_PORT || 5432,
        dialect: 'postgres',
        logging: false,
    }
);

const db = {};
db.Sequelize = Sequelize;
db.sequelize = sequelize;

db.User = require('./User')(sequelize, DataTypes);
db.Store = require('./Store')(sequelize, DataTypes);
db.Rating = require('./Rating')(sequelize, DataTypes);

// Associations
// User (Store Owner) has one Store (assuming 1-1 for simplicity or 1-to-many)
// "Store Owner... their store" implies ownership.
// But mostly Admin adds stores.
// Let's assume a Store doesn't strictly NEED an owner for the "List of stores" feature,
// but for "Store Owner Dashboard", we need to know which store belongs to them.
// Let's add ownerId to Store.
db.User.hasOne(db.Store, { foreignKey: 'ownerId', as: 'store' });
db.Store.belongsTo(db.User, { foreignKey: 'ownerId', as: 'owner' });

// User (Customer) has many Ratings
db.User.hasMany(db.Rating, { foreignKey: 'userId', as: 'ratings' });
db.Rating.belongsTo(db.User, { foreignKey: 'userId', as: 'user' });

// Store has many Ratings
db.Store.hasMany(db.Rating, { foreignKey: 'storeId', as: 'ratings' });
db.Rating.belongsTo(db.Store, { foreignKey: 'storeId', as: 'store' });

module.exports = db;
