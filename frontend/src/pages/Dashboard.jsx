import { useEffect, useState } from "react";
import API from "../services/api";

export default function Dashboard() {
    const [transactions, setTransactions] = useState([]);
    const [analytics, setAnalytics] = useState(null);

    const fetchData = async () => {
        const tx = await API.get("/transactions");
        const an = await API.get("/transactions/analytics");
        setTransactions(tx.data);
        setAnalytics(an.data);
    };

    useEffect(() => {
        fetchData();
    }, []);

    return (
        <div className="container">
            <h2>Dashboard</h2>

            {analytics && (
                <div className="card">
                    <p>Total Expense: ₹{analytics.totalExpense}</p>
                    <p>Total Income: ₹{analytics.totalIncome}</p>
                    <p>Balance: ₹{analytics.balance}</p>
                </div>
            )}

            <h3>Transactions</h3>
            {transactions.map((t) => (
                <div key={t._id} className="card">
                    <b>{t.category}</b> — ₹{t.amount}
                </div>
            ))}
        </div>
    );
}
