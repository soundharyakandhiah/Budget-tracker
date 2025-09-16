import React, { useEffect, useState } from "react";

function Summary() {
  const [transactions, setTransactions] = useState([]);

  useEffect(() => {
    fetch("http://localhost:5000/transactions")
      .then((res) => res.json())
      .then((data) => setTransactions(data))
      .catch((err) => console.error("❌ Error fetching transactions:", err));
  }, []);

  const income = transactions
    .filter((t) => t.amount > 0)
    .reduce((acc, t) => acc + t.amount, 0);

  const expense = transactions
    .filter((t) => t.amount < 0)
    .reduce((acc, t) => acc + t.amount, 0);

  const balance = income + expense;

  return (
    <div className="bg-white p-4 shadow rounded-lg mb-6 text-center">
      <h2 className="text-lg font-bold mb-2">Summary</h2>
      <p className="text-green-600">Income: ₹{income}</p>
      <p className="text-red-600">Expense: ₹{expense}</p>
      <p className="text-blue-600 font-bold">Balance: ₹{balance}</p>
    </div>
  );
}

export default Summary;
