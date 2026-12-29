
const express = require("express");
const router = express.Router();

const {
    getAllActivities,
    createActivity,
    updateActivity 
} = require("../controllers/activityController");

// GET all activities
router.get("/", getAllActivities);

// POST create activity
router.post("/", createActivity);
// PUT - Update existing activity
router.put("/:id", updateActivity);

module.exports = router;
