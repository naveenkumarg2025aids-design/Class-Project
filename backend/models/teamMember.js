const mongoose = require("mongoose");

const teamMemberSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        trim: true
    },
    email: {
        type: String,
        required: true,
        unique: true,
        lowercase: true,
        trim: true
    },
    role: {
        type: String,
        required: true,
        trim: true
    },
    department: {
        type: String,
        trim: true,
        default: ""
    },
    joinedDate: {
        type: Date
    }
}, {
    timestamps: true
});

module.exports = mongoose.model("TeamMember", teamMemberSchema);
