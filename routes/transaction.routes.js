const express = require("express");
const router = express.Router();

const {
    createTransaction,
    getTransactions,
    deleteTransaction,
    updateTransaction,
    getAnalytics,
    getCategoryAnalytics,
    getSummaryAnalytics,
} = require("../controllers/transaction.controller");

const { protect } = require("../middleware/auth.middleware");

// Create transaction
router.post("/", protect, createTransaction);

// Get all transactions for logged-in user
router.get("/", protect, getTransactions);

router.get("/analytics", protect, getAnalytics);
router.get("/analytics/category", protect, getCategoryAnalytics);
router.get("/analytics/summary", protect, getSummaryAnalytics);
router.delete("/:id", protect, deleteTransaction);
router.put("/:id", protect, updateTransaction);

module.exports = router;
