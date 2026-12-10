const TeamMember = require("../models/teamMember");
const mongoose = require("mongoose");

const createTeamMember = async (req, res) => {
    try {
        const { name, email, role, department, joinedDate } = req.body;

        if (!name || !name.trim() || !email || !email.trim() || !role || !role.trim()) {
            return res.status(400).json({
                message: "Name, email and role are required"
            });
        }

        const member = await TeamMember.create({
            name: name.trim(),
            email: email.trim(),
            role: role.trim(),
            department: department || "",
            joinedDate
        });

        res.status(201).json({
            message: "Team member created successfully",
            member
        });
    } catch (error) {
        if (error.code === 11000) {
            return res.status(409).json({
                message: "A team member with this email already exists"
            });
        }

        if (error.name === "ValidationError") {
            return res.status(400).json({
                message: error.message
            });
        }

        res.status(500).json({
            message: "Unable to create team member"
        });
    }
};

const getTeamMembers = async (req, res) => {
    try {
        const members = await TeamMember.find().sort({ createdAt: -1 });
        res.status(200).json({
            message: "Team members fetched successfully",
            members
        });
    } catch (error) {
        res.status(500).json({
            message: "Unable to fetch team members"
        });
    }
};

const updateTeamMember = async (req, res) => {
    try {
        if (!mongoose.isValidObjectId(req.params.id)) {
            return res.status(400).json({
                message: "Invalid team member ID"
            });
        }

        const allowedFields = ["name", "email", "role", "department", "joinedDate"];
        const updateData = {};

        allowedFields.forEach((field) => {
            if (req.body[field] !== undefined) {
                updateData[field] = req.body[field];
            }
        });

        if (updateData.name !== undefined && !String(updateData.name).trim()) {
            return res.status(400).json({ message: "Name is required" });
        }
        if (updateData.email !== undefined && !String(updateData.email).trim()) {
            return res.status(400).json({ message: "Email is required" });
        }
        if (updateData.role !== undefined && !String(updateData.role).trim()) {
            return res.status(400).json({ message: "Role is required" });
        }

        const member = await TeamMember.findByIdAndUpdate(
            req.params.id,
            updateData,
            { new: true, runValidators: true }
        );

        if (!member) {
            return res.status(404).json({
                message: "Team member not found"
            });
        }

        res.status(200).json({
            message: "Team member updated successfully",
            member
        });
    } catch (error) {
        if (error.code === 11000) {
            return res.status(409).json({
                message: "A team member with this email already exists"
            });
        }

        if (error.name === "ValidationError") {
            return res.status(400).json({
                message: error.message
            });
        }

        res.status(500).json({
            message: "Unable to update team member"
        });
    }
};

const deleteTeamMember = async (req, res) => {
    try {
        if (!mongoose.isValidObjectId(req.params.id)) {
            return res.status(400).json({
                message: "Invalid team member ID"
            });
        }

        const member = await TeamMember.findByIdAndDelete(req.params.id);

        if (!member) {
            return res.status(404).json({
                message: "Team member not found"
            });
        }

        res.status(200).json({
            message: "Team member deleted successfully"
        });
    } catch (error) {
        res.status(500).json({
            message: "Unable to delete team member"
        });
    }
};

module.exports = {
    createTeamMember,
    getTeamMembers,
    updateTeamMember,
    deleteTeamMember
};
