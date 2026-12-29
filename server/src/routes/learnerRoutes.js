
const express = require("express");
const router = express.Router();

const {
    getAllLearners
} = require("../controllers/learnerController");

// GET all learners
router.get("/", getAllLearners);

module.exports = router;
//Learners ke API URL aur unke controller ke beech connection banayegi.
