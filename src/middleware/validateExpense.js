const validateExpense = (req, res, next) => {
  let { title, amount, category, date } = req.body;

  title = title?.trim();
  category = category?.trim();

  if (!title) {
    return res.status(400).json({
      success: false,
      message: "Title is required",
    });
  }

  if (
    amount === undefined ||
    typeof Number(amount) !== "number" ||
    isNaN(Number(amount)) ||
    Number(amount) <= 0
  ) {
    return res.status(400).json({
      success: false,
      message: "Amount must be a positive number",
    });
  }

  if (!category) {
    return res.status(400).json({
      success: false,
      message: "Category is required",
    });
  }

  if (!date || isNaN(Date.parse(date))) {
    return res.status(400).json({
      success: false,
      message: "Invalid date",
    });
  }

  req.body.title = title;
  req.body.category = category;
  req.body.amount = Number(amount);

  next();
};

module.exports = validateExpense;