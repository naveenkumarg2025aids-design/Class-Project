
const Task = require("../models/task");

// CREATE TASK
const createTask = async (req, res) => {
    try {
        const { task_id, title, description } = req.body;

        // Validate input
        if (!task_id || !title) {
            return res.status(400).json({
                message: "Task ID and title are required"
            });
        }

        if (!Number.isInteger(Number(task_id)) || Number(task_id) <= 0) {
            return res.status(400).json({
                message: "Task ID must be a positive integer"
            });
        }

        // Create task for logged-in user
        const task = await Task.create({
            task_id: Number(task_id),
            user_id: req.user.id,
            title,
            description
        });

        res.status(201).json({
            message: "Task created successfully",
            task
        });

    } catch (error) {
        if (error.code === 11000) {
            return res.status(409).json({
                message: "This Task ID already exists in your account"
            });
        }

        res.status(500).json({
            message: error.message
        });
    }
};


// GET LOGGED-IN USER TASKS
const getTasks = async (req, res) => {
    try {
        const tasks = await Task.find({
            user_id: req.user.id
        }).sort({ createdAt: -1 });

        res.status(200).json({
            message: "Tasks fetched successfully",
            tasks
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};


// DELETE TASK
const deleteTask = async (req, res) => {
    try {
        const task_id = Number(req.params.task_id);

        const task = await Task.findOneAndDelete({
            task_id: task_id,
            user_id: req.user.id
        });

        if (!task) {
            return res.status(404).json({
                message: "Task not found"
            });
        }

        res.status(200).json({
            message: "Task deleted successfully"
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};


const updateTask = async (req, res) => {
    try {
        const { title, description } = req.body;

        if (!title || !title.trim()) {
            return res.status(400).json({
                message: "Task title is required"
            });
        }

        const task = await Task.findOneAndUpdate(
            {
                task_id: Number(req.params.task_id),
                user_id: req.user.id
            },
            {
                title: title.trim(),
                description
            },
            {
                new: true,
                runValidators: true
            }
        );

        if (!task) {
            return res.status(404).json({
                message: "Task not found"
            });
        }

        res.status(200).json({
            message: "Task updated successfully",
            task
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};



module.exports = {
    createTask,
    getTasks,
    updateTask,
    deleteTask
};
