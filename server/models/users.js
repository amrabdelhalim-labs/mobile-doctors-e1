const { DataTypes } = require('sequelize');
const db = require('./database');

const User = db.define('Users', {
    name: {
        type: DataTypes.STRING,
        allowNull: false,
        validate: {
            len: [3, 255]
        }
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
        allowNull: false
    },
    isDoctor: {
        type: DataTypes.BOOLEAN,
        defaultValue: false
    },
    latitude: {
        type: DataTypes.FLOAT
    },
    longitude: {
        type: DataTypes.FLOAT
    }
});

User.associate = models => {
    User.hasOne(models.Doctor, {
        foreignKey: 'userId',
        as: 'doctor',
        onDelete: 'CASCADE'
    });
};

module.exports = User;
