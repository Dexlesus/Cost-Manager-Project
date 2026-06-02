require("dotenv").config();

const express = require("express");
const mongoose = require("mongoose");

const app = express();
const requestLogger =
  require("./middleware/requestLogger");

app.use(requestLogger);

app.use(express.json());



mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log("MongoDB Connected Successfully");
  })
  .catch((err) => {
    console.error("MongoDB Connection Error:");
    console.error(err);
  });

app.get("/", (req, res) => {
  res.send("Users Service Running");
});

const userRoutes =
  require("./routes/user.routes");

app.use(userRoutes);

if (process.env.NODE_ENV !== "test") {

  app.listen(process.env.PORT, () => {

    console.log(
      `Server running on port ${process.env.PORT}`
    );

  });

}
module.exports = app;