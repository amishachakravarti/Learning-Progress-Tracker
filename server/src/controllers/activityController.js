
const db = require("../config/db");

// Get all activities
const getAllActivities = async (req, res) => {
    try {
        const [activities] = await db.query(
            "SELECT * FROM activities"
        );

        res.status(200).json(activities);

    } catch (error) {
        console.error("Error fetching activities:", error.message);

        res.status(500).json({
            message: "Failed to fetch activities"
        });
    }
};


const createActivity = async (req, res) => {
    try {
        const { title, topic, planned_hours } = req.body;

        // Validate required fields
        if (
            !title?.trim() ||
            !topic?.trim() ||
            !Number.isInteger(planned_hours) ||
            planned_hours <= 0
        ) {
            return res.status(400).json({
                message: "Title, topic and positive planned hours are required."
            });
        }

        // Insert activity into MySQL
        const [result] = await db.query(
            `INSERT INTO activities (title, topic, planned_hours)
             VALUES (?, ?, ?)`,
            [title.trim(), topic.trim(), planned_hours]
        );

        res.status(201).json({
            message: "Activity created successfully!",
            activityId: result.insertId
        });

    } catch (error) {
        console.error("Error creating activity:", error.message);

        res.status(500).json({
            message: "Failed to create activity"
        });
    }
};


const updateActivity = async (req, res) => {
    try {
        const { id } = req.params;
        const { title, topic, planned_hours } = req.body;

        if (
            !Number.isInteger(Number(id)) ||
            Number(id) <= 0 ||
            !title?.trim() ||
            !topic?.trim() ||
            !Number.isInteger(planned_hours) ||
            planned_hours <= 0
        ) {
            return res.status(400).json({
                message: "Valid ID, title, topic and positive planned hours are required."
            });
        }

        const [result] = await db.query(
            `UPDATE activities
             SET title = ?, topic = ?, planned_hours = ?
             WHERE id = ?`,
            [title.trim(), topic.trim(), planned_hours, Number(id)]
        );

        if (result.affectedRows === 0) {
            return res.status(404).json({
                message: "Activity not found"
            });
        }

        res.status(200).json({
            message: "Activity updated successfully!"
        });

    } catch (error) {
        console.error("Error updating activity:", error.message);

        res.status(500).json({
            message: "Failed to update activity"
        });
    }
};


module.exports = {
    getAllActivities,
    createActivity,
    updateActivity
};
