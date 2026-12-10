
const express = require("express");
const cors = require("cors");

const connectDB = require("./config/db");
const dotenv = require("dotenv");
dotenv.config();

connectDB();

const taskRoutes = require("./routes/taskRoutes");
const userRoutes = require("./routes/userRoutes");
const authRoutes = require("./routes/authRoutes");
const projectRoutes = require("./routes/projectRoutes");
const teamRoutes = require("./routes/teamRoutes");
const errormiddleware = require("./middleware/errorhandlingmiddleware");

const app = express();

const allowedorigins = [
    "http://localhost:5173",
    "https://class-project-pink-one.vercel.app"
];

const corsOption = {
    origin: function(origin, callback) {
        if (!origin || allowedorigins.includes(origin)) {
            return callback(null, true);
        }
        callback(new Error("Not allowed by CORS"));
    },
    methods: ["GET", "POST", "PUT", "DELETE", "PATCH"],
    allowedHeaders: ["Content-Type", "Authorization"]
};

app.use(cors(corsOption));
app.use(express.json());

app.use("/api/users", userRoutes);
app.use("/api/auth", authRoutes);
app.use("/api/tasks", taskRoutes);
app.use("/api/projects", projectRoutes);
app.use("/api/team", teamRoutes);

app.use(errormiddleware);

app.listen(5001, () => {
    console.log("Server is running on port 5001");
});
