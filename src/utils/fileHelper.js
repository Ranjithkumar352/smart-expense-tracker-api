const fs = require("fs").promises;
const path = require("path");

const DATA_FILE =
  process.env.NODE_ENV === "test"
    ? "test-expenses.json"
    : "expenses.json";

const FILE_PATH = path.join(__dirname, "../../data", DATA_FILE);

const readExpenses = async () => {
  try {
    const data = await fs.readFile(FILE_PATH, "utf-8");
    return JSON.parse(data);
  } catch (error) {
    return [];
  }
};

const writeExpenses = async (expenses) => {
  await fs.writeFile(FILE_PATH, JSON.stringify(expenses, null, 2));
};

module.exports = {
  readExpenses,
  writeExpenses,
  FILE_PATH,
};