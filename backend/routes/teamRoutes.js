const express = require("express");
const router = express.Router();

const {
    createTeamMember,
    getTeamMembers,
    updateTeamMember,
    deleteTeamMember
} = require("../controller/teamController");

const authmiddleware = require("../middleware/authmiddleware");
const authorizedrole = require("../middleware/rolemiddleware");

router.get("/", authmiddleware, getTeamMembers);
router.post("/", authmiddleware, authorizedrole("admin"), createTeamMember);
router.put("/:id", authmiddleware, authorizedrole("admin"), updateTeamMember);
router.delete("/:id", authmiddleware, authorizedrole("admin"), deleteTeamMember);

module.exports = router;
