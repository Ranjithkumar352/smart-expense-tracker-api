const expenseService = require("../services/expenseService");
const asyncHandler = require("../middleware/asyncHandler");

exports.addExpense = asyncHandler(async (req, res) => {
  const expense = await expenseService.addExpense(req.body);

  res.status(201).json({
    success: true,
    data: expense,
  });
});

exports.getExpenses = asyncHandler(async (req, res) => {
  const { category } = req.query;

  const expenses = category
    ? await expenseService.getExpensesByCategory(category)
    : await expenseService.getAllExpenses();

  res.json({
    success: true,
    count: expenses.length,
    data: expenses,
  });
});

exports.getTotal = asyncHandler(async (req, res) => {
  const totals = await expenseService.getTotalExpenses(req.query.category);

  res.json({
    success: true,
    data: totals,
  });
});

exports.deleteExpense = asyncHandler(async (req, res) => {
  const deleted = await expenseService.deleteExpense(req.params.id);

  if (!deleted) {
    const error = new Error("Expense not found");
    error.statusCode = 404;
    throw error;
  }

  res.json({
    success: true,
    message: "Expense deleted successfully",
    data: deleted,
  });
});