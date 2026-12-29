
const express = require("express");
const router = express.Router();

const {
    getLearnerAssignments,
     createAssignment,
      updateAssignmentStatus
} = require("../controllers/assignmentController");

// GET assignments of a learner
router.get("/learners/:id/assignments", getLearnerAssignments);
router.post("/assignments", createAssignment);
// PATCH - Update assignment status
router.patch("/assignments/:id/status", updateAssignmentStatus);
module.exports = router;
