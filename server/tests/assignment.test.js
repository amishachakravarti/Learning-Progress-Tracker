const request = require("supertest");
const app = require("../src/app");

describe("Assignments API", () => {

    test("GET learner assignments should return 200", async () => {

        const response = await request(app)
            .get("/api/v1/learners/1/assignments");

        expect(response.statusCode).toBe(200);
        expect(Array.isArray(response.body)).toBe(true);

    });

    test("Duplicate assignment should return 409", async () => {

        const response = await request(app)
            .post("/api/v1/assignments")
            .send({
                learner_id: 1,
                activity_id: 1
            });

        expect(response.statusCode).toBe(409);

    });

    test("Invalid assignment should return 400", async () => {

        const response = await request(app)
            .post("/api/v1/assignments")
            .send({
                learner_id: 1,
                activity_id: -5
            });

        expect(response.statusCode).toBe(400);

    });
    test("Non-existing learner should return 404", async () => {

    const response = await request(app)
        .post("/api/v1/assignments")
        .send({
            learner_id: 9999,
            activity_id: 1
        });

    expect(response.statusCode).toBe(404);

});

});