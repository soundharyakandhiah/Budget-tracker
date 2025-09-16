import { useEffect, useState } from "react";
import axios from "axios";
import TransactionForm from "./components/TransactionForm";
import TransactionList from "./components/TransactionList";
import ExpenseChart from "./components/Chart";

export default function App() {
  const [salary, setSalary] = useState(0);
  const [remaining, setRemaining] = useState(0);
  const [expenses, setExpenses] = useState([]);
  const [inputSalary, setInputSalary] = useState("");

  useEffect(() => {
    axios.get("http://localhost:5000/api/balance").then((res) => {
      setSalary(res.data.salary);
      setRemaining(res.data.remaining);
      setExpenses(res.data.expenses);
    });
  }, []);

  const handleSaveSalary = async () => {
    if (!inputSalary) return;
    const res = await axios.post("http://localhost:5000/api/salary", {
      salary: Number(inputSalary),
    });
    setSalary(res.data.salary);
    setRemaining(res.data.remaining);
    setExpenses([]);
    setInputSalary("");
  };

  const handleAddExpense = async (expense) => {
    const res = await axios.post("http://localhost:5000/api/expense", expense);
    setSalary(res.data.salary);
    setRemaining(res.data.remaining);
    setExpenses(res.data.expenses);
  };

  const remainingPercentage = salary ? (remaining / salary) * 100 : 100;

  return (
    <div className="min-h-screen bg-gray-900 p-6 text-white">
      <div className="max-w-4xl mx-auto space-y-6">
        <h1 className="text-4xl font-bold text-center text-indigo-400 mb-4">
          💸 Budget Tracker
        </h1>

        {/* Salary Input */}
        <div className="p-6 bg-gray-800 rounded-2xl shadow-xl border border-indigo-600">
          <h2 className="text-xl font-semibold mb-3 text-indigo-400">
            Enter Salary
          </h2>
          <div className="flex gap-3">
            <input
              type="number"
              placeholder="Salary"
              value={inputSalary}
              onChange={(e) => setInputSalary(e.target.value)}
              className="border p-3 rounded-xl flex-1 bg-gray-700 text-white border-gray-600 focus:ring-2 focus:ring-indigo-500 outline-none"
            />
            <button
              onClick={handleSaveSalary}
              className="bg-indigo-500 text-white font-semibold px-6 rounded-xl hover:bg-indigo-600 transition"
            >
              Save
            </button>
          </div>
        </div>

        {/* Balance Card */}
        <div className="p-6 bg-gray-800 rounded-2xl shadow-xl flex justify-between items-center border border-indigo-600">
          <div>
            <p className="text-lg text-gray-300">
              <strong>Total Salary:</strong> ₹{salary}
            </p>
            <p
              className={`text-lg font-semibold ${
                remainingPercentage < 20 ? "text-red-500" : "text-green-400"
              }`}
            >
              <strong>Remaining:</strong> ₹{remaining}{" "}
              {remainingPercentage < 20 && "⚠️ Low Budget!"}
            </p>
          </div>
        </div>

        {/* Expense Form */}
        <TransactionForm onAddExpense={handleAddExpense} dark />

        {/* Expense List */}
        <TransactionList expenses={expenses} dark />

        {/* Expense Chart */}
        <ExpenseChart expenses={expenses} />
      </div>
    </div>
  );
}
