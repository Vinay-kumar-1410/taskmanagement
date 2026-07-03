const { DataTypes } = require("sequelize");
const sequelize = require("../config/database");

const Task = sequelize.define("Task", {

    id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true
    },

    title: {
        type: DataTypes.STRING,
        allowNull: false
    },

    description: {
        type: DataTypes.TEXT
    },

    category: {
        type: DataTypes.ENUM(
            "Work",
            "Personal",
            "Study",
            "Shopping",
            "Health"
        ),
        defaultValue: "Work"
    },

    status: {
        type: DataTypes.ENUM(
            "Pending",
            "In Progress",
            "Completed"
        ),
        defaultValue: "Pending"
    },

    dueDate: {
        type: DataTypes.DATEONLY,
        allowNull: true
    },

    userId: {
        type: DataTypes.INTEGER,
        allowNull: false
    }

});

module.exports = Task;