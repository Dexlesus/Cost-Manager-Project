const request = require("supertest");
const app = require("../app");

describe("About API", () => {

  test("GET /api/about", async () => {

    const response =
      await request(app)
        .get("/api/about");

    expect(response.statusCode)
      .toBe(200);

    expect(response.body[0])
      .toHaveProperty("first_name");

    expect(response.body[0])
      .toHaveProperty("last_name");

  });

});