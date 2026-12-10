
const mongoose = require("mongoose");

const projectSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        trim: true
    },

    description: {
        type: String,
        trim: true
    },

    startDate: {
        type: Date,
        required: true
    },

    deadline: {
        type: Date
    },

    status: {
        type: String,
        enum: ["Pending", "In Progress", "Completed"],
        default: "Pending"
    },

    progress: {
        type: Number,
        default: 0,
        min: 0,
        max: 100
    }

}, {
    timestamps: true
});

module.exports = mongoose.model("Project", projectSchema);
