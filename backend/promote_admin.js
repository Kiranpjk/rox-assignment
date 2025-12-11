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

const User = require('./models/User')(sequelize, DataTypes);

const email = process.argv[2];

if (!email) {
    console.log('Please provide an email address. Usage: node promote_admin.js user@example.com');
    process.exit(1);
}

const promoteUser = async () => {
    try {
        await sequelize.authenticate();
        const user = await User.findOne({ where: { email } });
        
        if (!user) {
            console.log(`User with email ${email} not found.`);
            return;
        }

        user.role = 'system_admin';
        await user.save();
        console.log(`Success! User ${email} is now a System Administrator.`);
    } catch (error) {
        console.error('Error updating user:', error);
    } finally {
        await sequelize.close();
    }
};

promoteUser();
