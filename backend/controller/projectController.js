
const Project = require("../models/project");
const mongoose = require("mongoose");

// CREATE PROJECT
const createProject = async (req, res) => {
    try {
        const { name, description, startDate, deadline, status, progress } = req.body;

        if (!name || !name.trim() || !startDate) {
            return res.status(400).json({
                message: "Project name and start date are required"
            });
        }

        const project = await Project.create({
            name: name.trim(),
            description: description || "",
            startDate,
            deadline,
            status,
            progress
        });

        res.status(201).json({
            message: "Project created successfully",
            project
        });

    } catch (error) {
        if (error.name === "ValidationError") {
            return res.status(400).json({
                message: error.message
            });
        }

        res.status(500).json({
            message: "Unable to create project"
        });
    }
};


// GET ALL PROJECTS
const getProjects = async (req, res) => {
    try {
        const projects = await Project.find().sort({ createdAt: -1 });

        res.status(200).json({
            message: "Projects fetched successfully",
            projects
        });

    } catch (error) {
        res.status(500).json({
            message: "Unable to fetch projects"
        });
    }
};


// UPDATE PROJECT
const updateProject = async (req, res) => {
    try {
        if (!mongoose.isValidObjectId(req.params.id)) {
            return res.status(400).json({
                message: "Invalid project ID"
            });
        }

        const allowedFields = [
            "name",
            "description",
            "startDate",
            "deadline",
            "status",
            "progress"
        ];
        const updateData = {};

        allowedFields.forEach((field) => {
            if (req.body[field] !== undefined) {
                updateData[field] = req.body[field];
            }
        });

        if (updateData.name !== undefined && !updateData.name.trim()) {
            return res.status(400).json({
                message: "Project name is required"
            });
        }

        if (updateData.name !== undefined) {
            updateData.name = updateData.name.trim();
        }

        const project = await Project.findByIdAndUpdate(
            req.params.id,
            updateData,
            {
                new: true,
                runValidators: true
            }
        );

        if (!project) {
            return res.status(404).json({
                message: "Project not found"
            });
        }

        res.status(200).json({
            message: "Project updated successfully",
            project
        });

    } catch (error) {
        if (error.name === "ValidationError") {
            return res.status(400).json({
                message: error.message
            });
        }

        if (error.name === "CastError") {
            return res.status(400).json({
                message: "Invalid project ID"
            });
        }

        res.status(500).json({
            message: "Unable to update project"
        });
    }
};


// DELETE PROJECT
const deleteProject = async (req, res) => {
    try {
        if (!mongoose.isValidObjectId(req.params.id)) {
            return res.status(400).json({
                message: "Invalid project ID"
            });
        }

        const project = await Project.findByIdAndDelete(req.params.id);

        if (!project) {
            return res.status(404).json({
                message: "Project not found"
            });
        }

        res.status(200).json({
            message: "Project deleted successfully"
        });

    } catch (error) {
        res.status(500).json({
            message: "Unable to delete project"
        });
    }
};


module.exports = {
    createProject,
    getProjects,
    updateProject,
    deleteProject
};
