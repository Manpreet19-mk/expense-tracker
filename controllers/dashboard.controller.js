const Transaction = require("../models/Transaction");

/**
 * @desc    Get overall dashboard summary
 * @route   GET /api/dashboard/summary
 * @access  Private
 */
const getDashboardSummary = async (req, res) => {
    try {
        const transactions = await Transaction.find({ user: req.user._id });

        let totalIncome = 0;
        let totalExpense = 0;
        const categoryBreakdown = {};

        transactions.forEach((t) => {
            if (t.type === "income") {
                totalIncome += t.amount;
            } else {
                totalExpense += t.amount;
                categoryBreakdown[t.category] =
                    (categoryBreakdown[t.category] || 0) + t.amount;
            }
        });

        res.json({
            totalIncome,
            totalExpense,
            balance: totalIncome - totalExpense,
            transactionCount: transactions.length,
            categoryBreakdown,
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

/**
 * @desc    Category-wise expense analytics (Pie chart)
 * @route   GET /api/dashboard/category
 * @access  Private
 */
const getCategoryAnalytics = async (req, res) => {
    try {
        const data = await Transaction.aggregate([
            {
                $match: {
                    user: req.user._id,
                    type: "expense",
                },
            },
            {
                $group: {
                    _id: "$category",
                    totalAmount: { $sum: "$amount" },
                },
            },
        ]);

        res.json(data);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

/**
 * @desc    Income vs Expense summary
 * @route   GET /api/dashboard/income-expense
 * @access  Private
 */
const getIncomeExpenseSummary = async (req, res) => {
    try {
        const data = await Transaction.aggregate([
            { $match: { user: req.user._id } },
            {
                $group: {
                    _id: "$type",
                    totalAmount: { $sum: "$amount" },
                },
            },
        ]);

        res.json(data);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = {
    getDashboardSummary,
    getCategoryAnalytics,
    getIncomeExpenseSummary,
};
