const express = require("express");
const router = express.Router();

const {
    getAnalytics,
    getCategoryAnalytics,
    getSummaryAnalytics,
} = require("../controllers/transaction.controller");

const { protect } = require("../middleware/auth.middleware");

// Dashboard / Analytics routes
router.get("/summary", protect, getAnalytics);
router.get("/category", protect, getCategoryAnalytics);
router.get("/income-expense", protect, getSummaryAnalytics);

module.exports = router;
