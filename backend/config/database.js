const { Sequelize } = require("sequelize");


const sequelize = new Sequelize(
    "task_management",
    "root",
    "9381714327", {
        host: "localhost",
        dialect: "mysql"
    }
);


module.exports = sequelize;