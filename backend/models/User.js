module.exports = (sequelize, DataTypes) => {
    const User = sequelize.define('User', {
        name: {
            type: DataTypes.STRING,
            allowNull: false
        },
        email: {
            type: DataTypes.STRING,
            allowNull: false,
            unique: true,
            validate: {
                isEmail: true
            }
        },
        password: {
            type: DataTypes.STRING,
            allowNull: false,
            // Password validation will be handled before hashing in controller/hooks
        },
        address: {
            type: DataTypes.STRING,
            validate: {
                len: [0, 400] // Max 400
            }
        },
        role: {
            type: DataTypes.ENUM('system_admin', 'normal_user', 'store_owner'),
            defaultValue: 'normal_user'
        }
    });

    return User;
};
