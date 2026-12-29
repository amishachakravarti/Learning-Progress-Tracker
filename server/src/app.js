
const express = require("express");
const cors = require("cors");
const db = require("./config/db");
const learnerRoutes = require("./routes/learnerRoutes");
const activityRoutes = require("./routes/activityRoutes");
const assignmentRoutes = require("./routes/assignmentRoutes");
const summaryRoutes = require("./routes/summaryRoutes");

require("dotenv").config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use("/api/v1/learners", learnerRoutes);
app.use("/api/v1/activities", activityRoutes);
app.use("/api/v1", assignmentRoutes);
app.use("/api/v1", summaryRoutes);

// Test API
app.get("/", (req, res) => {
    res.json({
        message: "Learning Progress Tracker API is running!"
    });
});

// Test MySQL connection
app.get("/api/health", async (req, res) => {
    try {
        const [result] = await db.query("SELECT 1 AS db_connected");

        res.status(200).json({
            message: "Backend and MySQL connected successfully!",
            database: result[0].db_connected === 1
        });

    } catch (error) {
        console.error("Database connection error:", error.message);

        res.status(500).json({
            message: "Database connection failed"
        });
    }
});

// Start server
const PORT = process.env.PORT || 5000;

if (require.main === module) {
    app.listen(PORT, () => {
        console.log(`Server is running on port ${PORT}`);
    });
}

module.exports = app;
