
const mongoose = require("mongoose");

const taskSchema = new mongoose.Schema({
    task_id: {
        type: Number,
        required: true
    },

    user_id: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    },

    title: {
        type: String,
        required: true,
        trim: true
    },

    description: {
        type: String,
        trim: true
    }

}, {
    timestamps: true
});

// Prevent duplicate task IDs for the same user
taskSchema.index(
    { user_id: 1, task_id: 1 },
    { unique: true }
);

module.exports = mongoose.model("Task", taskSchema);
