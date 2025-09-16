export default function TransactionList({ expenses, dark }) {
  return (
    <div className={`p-6 rounded-2xl shadow-xl border mt-4 ${dark ? "bg-gray-800 border-indigo-600" : "bg-white border-blue-100"}`}>
      <h2 className={`text-xl font-semibold mb-3 ${dark ? "text-indigo-400" : "text-blue-600"}`}>Expenses</h2>
      <ul className="space-y-2 max-h-60 overflow-y-auto">
        {expenses.map((exp, index) => (
          <li
            key={index}
            className={`p-3 border rounded-xl flex justify-between items-center ${
              dark ? "bg-gray-700 border-gray-600" : "bg-gray-50 border-gray-200"
            }`}
          >
            <span>💰 ₹{exp.amount}</span>
            <span>🏷 {exp.category}</span>
            <span>📅 {exp.date}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
