
const db = require("../config/db");

const getAllLearners = async (req, res) => {
    try {
        const [learners] = await db.query(
            "SELECT * FROM learners"
        );

        res.status(200).json(learners);

    } catch (error) {
        console.error("Error fetching learners:", error.message);

        res.status(500).json({
            message: "Failed to fetch learners"
        });
    }
};

module.exports = {
    getAllLearners
};
