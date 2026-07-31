const express = require("express");

const router = express.Router();

const controller = require("../controllers/expenseController");
const validateExpense = require("../middleware/validateExpense");

/**
 * @swagger
 * components:
 *   schemas:
 *     Expense:
 *       type: object
 *       required:
 *         - title
 *         - amount
 *         - category
 *         - date
 *       properties:
 *         id:
 *           type: string
 *         title:
 *           type: string
 *         amount:
 *           type: number
 *         category:
 *           type: string
 *         date:
 *           type: string
 *           format: date
 */

/**
 * @swagger
 * /expenses:
 *   post:
 *     summary: Add a new expense
 *     tags: [Expenses]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/Expense'
 *     responses:
 *       201:
 *         description: Expense created successfully
 */
router.post("/", validateExpense, controller.addExpense);

/**
 * @swagger
 * /expenses:
 *   get:
 *     summary: Get all expenses
 *     tags: [Expenses]
 *     parameters:
 *       - in: query
 *         name: category
 *         schema:
 *           type: string
 *         description: Filter expenses by category
 *     responses:
 *       200:
 *         description: List of expenses
 */
router.get("/", controller.getExpenses);

/**
 * @swagger
 * /expenses/total:
 *   get:
 *     summary: Calculate total expenses
 *     tags: [Expenses]
 *     parameters:
 *       - in: query
 *         name: category
 *         schema:
 *           type: string
 *         description: Calculate total for a category
 *     responses:
 *       200:
 *         description: Total expenses
 */
router.get("/total", controller.getTotal);

/**
 * @swagger
 * /expenses/{id}:
 *   delete:
 *     summary: Delete an expense
 *     tags: [Expenses]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Expense deleted
 *       404:
 *         description: Expense not found
 */
router.delete("/:id", controller.deleteExpense);

module.exports = router;