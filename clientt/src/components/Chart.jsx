import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from "recharts";

export default function ExpenseChart({ expenses }) {
  const data = expenses.reduce((acc, exp) => {
    const found = acc.find((item) => item.name === exp.category);
    if (found) {
      found.value += exp.amount;
    } else {
      acc.push({ name: exp.category, value: exp.amount });
    }
    return acc;
  }, []);

  const COLORS = ["#00C49F", "#FFBB28", "#FF8042", "#8884D8", "#AA336A"];

  return (
    <div className="p-6 rounded-2xl shadow-xl border mt-6 bg-gray-800 border-indigo-600">
      <h2 className="text-xl font-semibold text-indigo-400 mb-4">
        Spending by Category
      </h2>
      <ResponsiveContainer width="100%" height={300}>
        <PieChart>
          <Pie
            data={data}
            dataKey="value"
            nameKey="name"
            outerRadius={120}
            fill="#8884d8"
            label={{ fill: "white" }}
          >
            {data.map((_, index) => (
              <Cell key={index} fill={COLORS[index % COLORS.length]} />
            ))}
          </Pie>
          <Tooltip
            contentStyle={{ backgroundColor: "#1F2937", borderRadius: "8px", color: "white" }}
          />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}
