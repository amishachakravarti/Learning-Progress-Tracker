
const express = require("express");
const router = express.Router();

const {
    getCohortSummary
} = require("../controllers/summaryController");

router.get("/cohort-summary", getCohortSummary);

module.exports = router;
