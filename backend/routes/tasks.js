const express = require("express");
const router = express.Router();

const Task = require("../models/Task");
const auth = require("../middleware/auth");

// =========================
// GET ALL TASKS
// =========================

router.get("/", auth, async(req, res) => {

    try {

        const tasks = await Task.findAll({

            where: {
                userId: req.user.id
            },

            order: [
                ["createdAt", "DESC"]
            ]

        });

        res.json(tasks);

    } catch (err) {

        res.status(500).json({
            message: err.message
        });

    }

});

// =========================
// ADD TASK
// =========================

router.post("/", auth, async(req, res) => {

    try {

        const task = await Task.create({

            title: req.body.title,

            description: req.body.description,

            category: req.body.category,

            status: req.body.status,

            dueDate: req.body.dueDate,

            userId: req.user.id

        });

        // Socket.IO
        const io = req.app.get("io");
        io.emit("taskUpdated");

        res.json(task);

    } catch (err) {

        res.status(500).json({
            message: err.message
        });

    }

});

// =========================
// UPDATE TASK
// =========================

router.put("/:id", auth, async(req, res) => {

    try {

        const task = await Task.findOne({

            where: {
                id: req.params.id,
                userId: req.user.id
            }

        });

        if (!task) {

            return res.status(404).json({
                message: "Task not found"
            });

        }

        await task.update({

            title: req.body.title,

            description: req.body.description,

            category: req.body.category,

            status: req.body.status,

            dueDate: req.body.dueDate

        });

        // Socket.IO
        const io = req.app.get("io");
        io.emit("taskUpdated");

        res.json(task);

    } catch (err) {

        res.status(500).json({
            message: err.message
        });

    }

});

// =========================
// DELETE TASK
// =========================

router.delete("/:id", auth, async(req, res) => {

    try {

        const task = await Task.findOne({

            where: {
                id: req.params.id,
                userId: req.user.id
            }

        });

        if (!task) {

            return res.status(404).json({
                message: "Task not found"
            });

        }

        await task.destroy();

        // Socket.IO
        const io = req.app.get("io");
        io.emit("taskUpdated");

        res.json({
            message: "Task Deleted Successfully"
        });

    } catch (err) {

        res.status(500).json({
            message: err.message
        });

    }

});

module.exports = router;