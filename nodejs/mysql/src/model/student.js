const { DataTypes } = require('sequelize');
const sequelize = require('../config/dbcon');


const Student = sequelize.define('student', {
    name: {
        type: DataTypes.STRING,
        allowNull: false
    },
    mobile: {
        type: DataTypes.STRING,
        allowNull: false,
    },
    image: {
        type: DataTypes.STRING,
        allowNull: false,
        defaultValue: 'https://via.placeholder.com/150'
    },
    course: {
        type: DataTypes.STRING,
    }
}, {
    timestamps: true
})

module.exports = Student;