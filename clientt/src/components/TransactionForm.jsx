import { useState } from "react";

export default function TransactionForm({ onAddExpense, dark }) {
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("Food");
  const [date, setDate] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!amount || !date) return;

    onAddExpense({
      amount: Number(amount),
      category,
      date,
    });

    setAmount("");
    setCategory("Food");
    setDate("");
  };

  return (
    <form
      onSubmit={handleSubmit}
      className={`p-6 rounded-2xl shadow-xl border space-y-4 ${
        dark ? "bg-gray-800 border-indigo-600" : "bg-white border-blue-100"
      }`}
    >
      <h2 className={`text-xl font-semibold mb-2 ${dark ? "text-indigo-400" : "text-blue-600"}`}>
        Add Expense
      </h2>
      <div className="flex flex-col md:flex-row gap-3">
        <input
          type="number"
          placeholder="Amount"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          className={`border p-3 rounded-xl flex-1 focus:ring-2 focus:ring-indigo-500 outline-none ${
            dark ? "bg-gray-700 text-white border-gray-600" : "bg-white"
          }`}
        />
        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className={`border p-3 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none ${
            dark ? "bg-gray-700 text-white border-gray-600" : "bg-white"
          }`}
        >
          <option>Food</option>
          <option>Rent</option>
          <option>Travel</option>
          <option>Shopping</option>
          <option>Other</option>
        </select>
        <input
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
          className={`border p-3 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none ${
            dark ? "bg-gray-700 text-white border-gray-600" : "bg-white"
          }`}
        />
      </div>
      <button
        className={`font-semibold px-6 py-2 rounded-xl w-full md:w-auto transition ${
          dark ? "bg-indigo-500 hover:bg-indigo-600 text-white" : "bg-blue-600 hover:bg-blue-700 text-white"
        }`}
      >
        Add Expense
      </button>
    </form>
  );
}
