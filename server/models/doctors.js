const { DataTypes } = require('sequelize');
const db = require('./database');

const Doctor = db.define('Doctors', {
    userId: {
        type: DataTypes.INTEGER,
        allowNull: false,
        unique: true
    },
    specialization: {
        type: DataTypes.STRING,
        allowNull: false
    },
    address: {
        type: DataTypes.STRING,
        allowNull: false
    },
    workHours: {
        type: DataTypes.STRING,
        allowNull: false
    },
    phone: {
        type: DataTypes.STRING,
        allowNull: false
    }
});

Doctor.associate = models => {
    Doctor.belongsTo(models.User, { foreignKey: 'userId', onDelete: 'CASCADE' });
};

module.exports = Doctor;
