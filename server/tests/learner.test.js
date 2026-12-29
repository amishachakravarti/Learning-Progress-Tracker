const request = require("supertest");
const app = require("../src/app");
const db = require("../src/config/db");

describe("Learners API", () => {

    test("GET /api/v1/learners should return all learners", async () => {

        const response = await request(app)
            .get("/api/v1/learners");

        expect(response.statusCode).toBe(200);

        expect(Array.isArray(response.body)).toBe(true);

        expect(response.body.length).toBeGreaterThan(0);

        expect(response.body[0]).toHaveProperty("id");
        expect(response.body[0]).toHaveProperty("display_name");
        expect(response.body[0]).toHaveProperty("cohort");

    });

});

afterAll(async () => {
    await db.end();
});