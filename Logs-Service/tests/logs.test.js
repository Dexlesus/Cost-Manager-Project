const request = require("supertest");
const app = require("../app");

describe("Logs API", () => {

  test("GET /api/logs", async () => {

    const response =
      await request(app)
        .get("/api/logs");

    expect(response.statusCode)
      .toBe(200);

  });
  test("POST /api/logs", async () => {

  const response =
    await request(app)
      .post("/api/logs")
      .send({
        level: "info",
        message: "test",
        endpoint: "/api/test",
        method: "GET"
      });

  expect(response.statusCode)
    .toBe(201);

});

});