const request = require("supertest");
const app = require("../app");

describe("Costs API", () => {

  test("POST /api/add", async () => {

    const response =
      await request(app)
        .post("/api/add")
        .send({
          userid: 123123,
          description: "test cost",
          category: "food",
          sum: 10
        });
        console.log(response.body);
        
    expect(response.statusCode)
      .toBe(201);

  });

  test("GET /api/report", async () => {

    const response =
      await request(app)
        .get(
          "/api/report?id=123123&year=2026&month=6"
        );

    expect(response.statusCode)
      .toBe(200);

  });
  test("Invalid category", async () => {

  const response =
    await request(app)
      .post("/api/add")
      .send({
        userid: 123123,
        description: "test",
        category: "cars",
        sum: 10
      });

  expect(response.statusCode)
    .toBe(400);

});
test("Invalid sum", async () => {

  const response =
    await request(app)
      .post("/api/add")
      .send({
        userid: 123123,
        description: "test",
        category: "food",
        sum: -10
      });

  expect(response.statusCode)
    .toBe(400);

});
test("Missing fields", async () => {

  const response =
    await request(app)
      .post("/api/add")
      .send({});

  expect(response.statusCode)
    .toBe(400);

});

});