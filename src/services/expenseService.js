const { randomUUID } = require("crypto");
const {
  readExpenses,
  writeExpenses,
} = require("../utils/fileHelper");

const getAllExpenses = async () => {
  return await readExpenses();
};

const addExpense = async (expense) => {
  const expenses = await readExpenses();

  const newExpense = {
    id: randomUUID(),
    ...expense,
  };

  expenses.push(newExpense);

  await writeExpenses(expenses);

  return newExpense;
};

const deleteExpense = async (id) => {
  const expenses = await readExpenses();

  const index = expenses.findIndex((expense) => expense.id === id);

  if (index === -1) return null;

  const deletedExpense = expenses.splice(index, 1)[0];

  await writeExpenses(expenses);

  return deletedExpense;
};

const getExpensesByCategory = async (category) => {
  const expenses = await readExpenses();

  return expenses.filter(
    (expense) =>
      expense.category.toLowerCase() === category.toLowerCase()
  );
};

const getTotalExpenses = async (category) => {
  const expenses = await readExpenses();

  const filtered = category
    ? expenses.filter(
        (expense) =>
          expense.category.toLowerCase() === category.toLowerCase()
      )
    : expenses;

  const total = filtered.reduce(
    (sum, expense) => sum + Number(expense.amount),
    0
  );

  return {
    category: category || "All",
    total,
  };
};

module.exports = {
  getAllExpenses,
  addExpense,
  deleteExpense,
  getExpensesByCategory,
  getTotalExpenses,
};