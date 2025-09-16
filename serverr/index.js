import express from "express";
import cors from "cors";

const app = express();
app.use(cors());
app.use(express.json());

let salary = 0;
let remaining = 0;
let expenses = []; // store all expenses

// 👉 Save salary
app.post("/api/salary", (req, res) => {
  const { salary: userSalary } = req.body;
  salary = userSalary;
  remaining = userSalary;
  expenses = []; // reset when new salary is entered
  res.json({ salary, remaining });
});

// 👉 Add expense with category + date
app.post("/api/expense", (req, res) => {
  const { amount, category, date } = req.body;
  const expense = { amount, category, date };
  expenses.push(expense);

  remaining -= amount;

  res.json({ salary, remaining, expenses });
});

// 👉 Get balance + expenses
app.get("/api/balance", (req, res) => {
  res.json({ salary, remaining, expenses });
});

const PORT = 5000;
app.listen(PORT, () => console.log(`✅ Server running on port ${PORT}`));
