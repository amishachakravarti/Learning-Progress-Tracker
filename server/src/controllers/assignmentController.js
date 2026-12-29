
const db = require("../config/db");

// Get assignments of a specific learner
const getLearnerAssignments = async (req, res) => {
    try {
        const { id } = req.params;

        // Validate learner ID
        if (!Number.isInteger(Number(id)) || Number(id) <= 0) {
            return res.status(400).json({
                message: "Invalid learner ID"
            });
        }

        // Check whether learner exists
        const [learners] = await db.query(
            "SELECT id FROM learners WHERE id = ?",
            [Number(id)]
        );

        if (learners.length === 0) {
            return res.status(404).json({
                message: "Learner not found"
            });
        }

        // Fetch learner's assignments with activity details
        const [assignments] = await db.query(
            `SELECT
                ass.id AS assignment_id,
                a.id AS activity_id,
                a.title,
                a.topic,
                a.planned_hours,
                ass.status
             FROM assignments ass
             INNER JOIN activities a
                ON ass.activity_id = a.id
             WHERE ass.learner_id = ?`,
            [Number(id)]
        );

        res.status(200).json(assignments);

    } catch (error) {
        console.error("Error fetching assignments:", error.message);

        res.status(500).json({
            message: "Failed to fetch assignments"
        });
    }
};

const createAssignment = async (req, res) => {
    try {
        const { learner_id, activity_id } = req.body;

        if (
            !Number.isInteger(learner_id) ||
            learner_id <= 0 ||
            !Number.isInteger(activity_id) ||
            activity_id <= 0
        ) {
            return res.status(400).json({
                message: "Valid learner_id and activity_id are required."
            });
        }

        const [learners] = await db.query(
            "SELECT id FROM learners WHERE id = ?",
            [learner_id]
        );

        if (learners.length === 0) {
            return res.status(404).json({
                message: "Learner not found"
            });
        }

        const [activities] = await db.query(
            "SELECT id FROM activities WHERE id = ?",
            [activity_id]
        );

        if (activities.length === 0) {
            return res.status(404).json({
                message: "Activity not found"
            });
        }

        const [result] = await db.query(
            `INSERT INTO assignments (learner_id, activity_id)
             VALUES (?, ?)`,
            [learner_id, activity_id]
        );

        res.status(201).json({
            message: "Assignment created successfully!",
            assignmentId: result.insertId
        });

    } catch (error) {
        if (error.code === "ER_DUP_ENTRY") {
            return res.status(409).json({
                message: "This activity is already assigned to this learner."
            });
        }

        console.error("Error creating assignment:", error.message);

        res.status(500).json({
            message: "Failed to create assignment"
        });
    }
};

const updateAssignmentStatus = async (req, res) => {
    try {
        const { id } = req.params;
        const { status } = req.body;

        // Validate assignment ID
        if (!Number.isInteger(Number(id)) || Number(id) <= 0) {
            return res.status(400).json({
                message: "Invalid assignment ID"
            });
        }

        // Allowed statuses
        const allowedStatuses = [
            "Not Started",
            "In Progress",
            "Completed"
        ];

        if (!allowedStatuses.includes(status)) {
            return res.status(400).json({
                message: "Invalid status. Allowed: Not Started, In Progress, Completed"
            });
        }

        // Update status
        const [result] = await db.query(
            `UPDATE assignments
             SET status = ?
             WHERE id = ?`,
            [status, Number(id)]
        );

        if (result.affectedRows === 0) {
            return res.status(404).json({
                message: "Assignment not found"
            });
        }

        res.status(200).json({
            message: "Assignment status updated successfully!",
            assignmentId: Number(id),
            status
        });

    } catch (error) {
        console.error("Error updating assignment:", error.message);

        res.status(500).json({
            message: "Failed to update assignment status"
        });
    }
};


module.exports = {
    getLearnerAssignments,
    createAssignment,
    updateAssignmentStatus
};
