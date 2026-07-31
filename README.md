# Smart Expense Tracker API

A RESTful API for managing personal expenses built using **Node.js** and **Express.js**. The API allows users to add, view, filter, calculate totals, and delete expenses. Data is stored in a local JSON file, making it lightweight and easy to run without a database.

## Features

- Add a new expense
- View all expenses
- Filter expenses by category
- Calculate total expenses
- Calculate total expenses by category
- Delete an expense
- Input validation
- JSON file storage
- Global error handling
- Automated testing with Jest and Supertest
- Interactive API documentation with Swagger

## Tech Stack

- Node.js
- Express.js
- Jest
- Supertest
- Swagger UI
- swagger-jsdoc

## Project Structure

```text
smart-expense-tracker/
│
├── data/
│   ├── expenses.json
│   └── test-expenses.json
│
├── src/
│   ├── controllers/
│   ├── middleware/
│   ├── routes/
│   ├── services/
│   ├── utils/
│   ├── app.js
│   └── swagger.js
│
├── tests/
│   └── expense.test.js
│
├── README.md
├── AI_NOTES.md
├── package.json
└── server.js
```

## Installation

Clone the repository:

```bash
git clone <repository-url>
```

Move into the project folder:

```bash
cd smart-expense-tracker/backend
```

Install dependencies:

```bash
npm install
```

## Running the Server

Development mode:

```bash
npm run dev
```

Production mode:

```bash
npm start
```

The server will start at:

```text
http://localhost:3000
```

## Running Tests

```bash
npm test
```

Current Status:

- 12/12 automated tests passing

## API Documentation

Swagger UI is available at:

```text
http://localhost:3000/api-docs
```

## API Endpoints

### Home

| Method | Endpoint |
|---------|----------|
| GET | `/` |

### Expenses

| Method | Endpoint | Description |
|---------|----------|-------------|
| POST | `/expenses` | Add a new expense |
| GET | `/expenses` | Get all expenses |
| GET | `/expenses?category=Food` | Filter by category |
| GET | `/expenses/total` | Get total expenses |
| GET | `/expenses/total?category=Food` | Get total by category |
| DELETE | `/expenses/:id` | Delete an expense |

## Sample Request

```json
{
  "title": "Groceries",
  "amount": 500,
  "category": "Food",
  "date": "2026-07-31"
}
```

## Sample Success Response

```json
{
  "success": true,
  "data": {
    "id": "generated-id",
    "title": "Groceries",
    "amount": 500,
    "category": "Food",
    "date": "2026-07-31"
  }
}
```

## Validation Rules

- Title is required.
- Amount must be greater than zero.
- Category is required.
- Date must be a valid date.

## Error Responses

### 400 Bad Request

```json
{
  "success": false,
  "message": "Title is required"
}
```

### 404 Not Found

```json
{
  "success": false,
  "message": "Expense not found"
}
```

## Testing

The project includes automated tests using **Jest** and **Supertest** covering:

- API status endpoint
- Add expense
- Validation failures
- View all expenses
- Filter by category
- Total calculations
- Delete expense
- Invalid routes
- Error handling

