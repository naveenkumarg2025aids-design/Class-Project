
const express = require("express");
const router = express.Router();

const {
    createTask,
    getTasks,
    deleteTask,
    updateTask
} = require("../controller/taskController");

const authmiddleware = require("../middleware/authmiddleware");

// Create Task
router.post("/", authmiddleware, createTask);

// Get User Tasks
router.get("/", authmiddleware, getTasks);

// Delete Task
router.delete("/:task_id", authmiddleware, deleteTask);

router.put("/:task_id", authmiddleware, updateTask);

module.exports = router;
