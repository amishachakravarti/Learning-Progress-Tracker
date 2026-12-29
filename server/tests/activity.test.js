const request = require("supertest");
const app = require("../src/app");
const db = require("../src/config/db");

describe("Activities API", () => {

    test("GET /api/v1/activities should return all activities", async () => {

        const response = await request(app)
            .get("/api/v1/activities");

        expect(response.statusCode).toBe(200);

        expect(Array.isArray(response.body)).toBe(true);

        expect(response.body.length).toBeGreaterThan(0);

        expect(response.body[0]).toHaveProperty("id");
        expect(response.body[0]).toHaveProperty("title");
        expect(response.body[0]).toHaveProperty("topic");
        expect(response.body[0]).toHaveProperty("planned_hours");

    });

});

afterAll(async () => {
    await db.end();
});