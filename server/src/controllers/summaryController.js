
const db = require("../config/db");

const getCohortSummary = async (req, res) => {
    try {
        const [summary] = await db.query(`
            SELECT
                (SELECT COUNT(*) FROM learners)
                    AS total_learners,

                (SELECT COUNT(*) FROM assignments)
                    AS total_assignments,

                (SELECT COUNT(*)
                 FROM assignments
                 WHERE status = 'Completed')
                    AS completed_assignments
        `);

        res.status(200).json(summary[0]);

    } catch (error) {
        console.error("Summary error:", error.message);

        res.status(500).json({
            message: "Failed to fetch cohort summary"
        });
    }
};

module.exports = {
    getCohortSummary
};
