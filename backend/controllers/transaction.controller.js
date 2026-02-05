const Transaction = require("../models/Transaction");

// @desc    Create new transaction
// @route   POST /api/transactions
// @access  Private
const createTransaction = async (req, res) => {
    try {
        const { type, amount, category, description, date } = req.body;

        if (!type || !amount || !category) {
            return res.status(400).json({ message: "Missing required fields" });
        }

        const transaction = await Transaction.create({
            user: req.user._id,
            type,
            amount,
            category,
            description,
            date,
        });

        res.status(201).json(transaction);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Get all transactions
// @route   GET /api/transactions
// @access  Private
const getTransactions = async (req, res) => {
    try {
        const { type, category, startDate, endDate, page = 1, limit = 10 } = req.query;

        const query = { user: req.user._id };

        if (type) query.type = type;
        if (category) query.category = category;

        if (startDate || endDate) {
            query.date = {};
            if (startDate) query.date.$gte = new Date(startDate);
            if (endDate) query.date.$lte = new Date(endDate);
        }

        const transactions = await Transaction.find(query)
            .sort({ date: -1 })
            .limit(Number(limit))
            .skip((Number(page) - 1) * Number(limit));

        res.json(transactions);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const deleteTransaction = async (req, res) => {
    try {
        const transaction = await Transaction.findById(req.params.id);

        if (!transaction) {
            return res.status(404).json({ message: "Transaction not found" });
        }

        // Ensure user owns the transaction
        if (transaction.user.toString() !== req.user._id.toString()) {
            return res.status(401).json({ message: "Not authorized" });
        }

        await transaction.deleteOne();

        res.json({ message: "Transaction removed" });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const updateTransaction = async (req, res) => {
    try {
        const transaction = await Transaction.findOne({
            _id: req.params.id,
            user: req.user._id,
        });

        if (!transaction) {
            return res.status(404).json({ message: "Transaction not found" });
        }

        transaction.title = req.body.title || transaction.title;
        transaction.amount = req.body.amount || transaction.amount;
        transaction.type = req.body.type || transaction.type;
        transaction.category = req.body.category || transaction.category;
        transaction.date = req.body.date || transaction.date;

        const updated = await transaction.save();
        res.json(updated);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Get dashboard analytics
// @route   GET /api/transactions/analytics
// @access  Private
const getAnalytics = async (req, res) => {
    try {
        const transactions = await Transaction.find({ user: req.user._id });

        let totalIncome = 0;
        let totalExpense = 0;

        const categoryMap = {};

        transactions.forEach((t) => {
            if (t.type === "income") {
                totalIncome += t.amount;
            } else {
                totalExpense += t.amount;

                categoryMap[t.category] =
                    (categoryMap[t.category] || 0) + t.amount;
            }
        });

        res.json({
            totalIncome,
            totalExpense,
            balance: totalIncome - totalExpense,
            transactionCount: transactions.length,
            categoryBreakdown: categoryMap,
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// CATEGORY-WISE EXPENSE (Pie Chart)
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
                    total: { $sum: "$amount" },
                },
            },
        ]);

        res.json(data);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// INCOME VS EXPENSE (Pie Chart)
const getSummaryAnalytics = async (req, res) => {
    try {
        const data = await Transaction.aggregate([
            {
                $match: { user: req.user._id },
            },
            {
                $group: {
                    _id: "$type",
                    total: { $sum: "$amount" },
                },
            },
        ]);

        res.json(data);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};


module.exports = {
    createTransaction,
    getTransactions,
    deleteTransaction,
    updateTransaction,
    getAnalytics,
    getCategoryAnalytics,
    getSummaryAnalytics,

};
