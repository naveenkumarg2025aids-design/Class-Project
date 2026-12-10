
const express = require("express");
const router = express.Router();

const {
    createProject,
    getProjects,
    updateProject,
    deleteProject
} = require("../controller/projectController");

const authmiddleware = require("../middleware/authmiddleware");
const authorizedrole = require("../middleware/rolemiddleware");

// Get all projects
router.get("/", authmiddleware, getProjects);

// Create project
router.post(
    "/",
    authmiddleware,
    authorizedrole("admin"),
    createProject
);

// Update project
router.put(
    "/:id",
    authmiddleware,
    authorizedrole("admin"),
    updateProject
);

// Delete project
router.delete(
    "/:id",
    authmiddleware,
    authorizedrole("admin"),
    deleteProject
);

module.exports = router;
