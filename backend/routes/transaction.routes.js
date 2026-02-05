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

// Create transactio

router.get("/analytics", protect, getAnalytics);
router.get("/summary", protect, getSummaryAnalytics);
router.get("/category", protect, getCategoryAnalytics);

router.get("/", protect, getTransactions);
router.post("/", protect, createTransaction);
router.put("/:id", protect, updateTransaction);
router.delete("/:id", protect, deleteTransaction);

module.exports = router;
