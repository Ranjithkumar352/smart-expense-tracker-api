const request = require("supertest");
const fs = require("fs").promises;

process.env.NODE_ENV = "test";

const app = require("../src/app");
const { FILE_PATH } = require("../src/utils/fileHelper");

beforeEach(async () => {
  await fs.writeFile(FILE_PATH, JSON.stringify([], null, 2));
});

describe("Smart Expense Tracker API", () => {

  describe("GET /", () => {
    it("should return API status", async () => {
      const res = await request(app).get("/");

      expect(res.statusCode).toBe(200);
      expect(res.body.success).toBe(true);
    });
  });

  describe("POST /expenses", () => {

    it("should create a new expense", async () => {

      const res = await request(app)
        .post("/expenses")
        .send({
          title: "Groceries",
          amount: 500,
          category: "Food",
          date: "2026-07-31"
        });

      expect(res.statusCode).toBe(201);
      expect(res.body.data.title).toBe("Groceries");
    });

    it("should reject when title is missing", async () => {

      const res = await request(app)
        .post("/expenses")
        .send({
          amount: 500,
          category: "Food",
          date: "2026-07-31"
        });

      expect(res.statusCode).toBe(400);
    });

    it("should reject negative amount", async () => {

      const res = await request(app)
        .post("/expenses")
        .send({
          title: "Groceries",
          amount: -50,
          category: "Food",
          date: "2026-07-31"
        });

      expect(res.statusCode).toBe(400);
    });

    it("should reject invalid date", async () => {

      const res = await request(app)
        .post("/expenses")
        .send({
          title: "Groceries",
          amount: 200,
          category: "Food",
          date: "abc"
        });

      expect(res.statusCode).toBe(400);
    });

  });

  describe("GET /expenses", () => {

    beforeEach(async () => {

      await request(app)
        .post("/expenses")
        .send({
          title: "Pizza",
          amount: 400,
          category: "Food",
          date: "2026-07-31"
        });

      await request(app)
        .post("/expenses")
        .send({
          title: "Movie",
          amount: 250,
          category: "Entertainment",
          date: "2026-07-30"
        });

    });

    it("should return all expenses", async () => {

      const res = await request(app).get("/expenses");

      expect(res.statusCode).toBe(200);
      expect(res.body.count).toBe(2);

    });

    it("should filter by category", async () => {

      const res = await request(app)
        .get("/expenses?category=Food");

      expect(res.statusCode).toBe(200);
      expect(res.body.count).toBe(1);
      expect(res.body.data[0].category).toBe("Food");

    });

  });

  describe("GET /expenses/total", () => {

    beforeEach(async () => {

      await request(app)
        .post("/expenses")
        .send({
          title: "Pizza",
          amount: 400,
          category: "Food",
          date: "2026-07-31"
        });

      await request(app)
        .post("/expenses")
        .send({
          title: "Burger",
          amount: 600,
          category: "Food",
          date: "2026-07-30"
        });

    });

    it("should calculate overall total", async () => {

      const res = await request(app)
        .get("/expenses/total");

      expect(res.statusCode).toBe(200);
      expect(res.body.data.total).toBe(1000);

    });

    it("should calculate category total", async () => {

      const res = await request(app)
        .get("/expenses/total?category=Food");

      expect(res.statusCode).toBe(200);
      expect(res.body.data.total).toBe(1000);

    });

  });

  describe("DELETE /expenses/:id", () => {

    it("should delete an expense", async () => {

      const create = await request(app)
        .post("/expenses")
        .send({
          title: "Laptop",
          amount: 2000,
          category: "Office",
          date: "2026-07-31"
        });

      const id = create.body.data.id;

      const res = await request(app)
        .delete(`/expenses/${id}`);

      expect(res.statusCode).toBe(200);
      expect(res.body.success).toBe(true);

    });

    it("should return 404 for invalid id", async () => {

      const res = await request(app)
        .delete("/expenses/random-id");

      expect(res.statusCode).toBe(404);

    });

  });

  describe("404 Routes", () => {

    it("should return 404 for unknown route", async () => {

      const res = await request(app)
        .get("/unknown");

      expect(res.statusCode).toBe(404);

    });

  });

});