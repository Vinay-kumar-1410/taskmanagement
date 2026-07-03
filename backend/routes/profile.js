const express = require("express");
const router = express.Router();

const auth = require("../middleware/auth");
const User = require("../models/User");
const Task = require("../models/Task");

// Get Logged-in User Profile

router.get("/", auth, async(req, res) => {

    try {

        const user = await User.findByPk(req.user.id, {
            attributes: ["id", "name", "email"]
        });

        const totalTasks = await Task.count({
            where: { userId: req.user.id }
        });

        const completedTasks = await Task.count({
            where: {
                userId: req.user.id,
                status: "Completed"
            }
        });

        const pendingTasks = await Task.count({
            where: {
                userId: req.user.id,
                status: "Pending"
            }
        });

        const inProgressTasks = await Task.count({
            where: {
                userId: req.user.id,
                status: "In Progress"
            }
        });

        res.json({
            user,
            totalTasks,
            completedTasks,
            pendingTasks,
            inProgressTasks
        });

    } catch (err) {

        res.status(500).json({
            message: err.message
        });

    }

});

module.exports = router;