const request = require("supertest");
const app = require("../app");

describe("Users API", () => {

  test("GET /api/users", async () => {

    const response =
      await request(app)
        .get("/api/users");

    expect(response.statusCode)
      .toBe(200);

  });
  test("GET /api/users/123123", async () => {

  const response =
    await request(app)
      .get("/api/users/123123");

  expect(response.statusCode)
    .toBe(200);

});
test("POST /api/add", async () => {

  const response =
    await request(app)
      .post("/api/add")
      .send({
  id: Date.now(),
  first_name: "test",
  last_name: "user",
  birthday: "2000-01-01"
});

  expect(response.statusCode)
    .toBe(201);

});
test("GET user not found", async () => {

  const response =
    await request(app)
      .get("/api/users/99999999");

  expect(response.statusCode)
    .toBe(404);

});
test("POST duplicate user", async () => {

  const response =
    await request(app)
      .post("/api/add")
      .send({
        id: 123123,
        first_name: "mosh",
        last_name: "israeli",
        birthday: "2000-01-01"
      });

  expect(response.statusCode)
    .toBe(400);

});
test("POST missing fields", async () => {

  const response =
    await request(app)
      .post("/api/add")
      .send({
        id: 123123
      });

  expect(response.statusCode)
    .toBe(400);

});

});