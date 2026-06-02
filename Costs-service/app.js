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
    console.error(err);
  });

const costRoutes =
  require("./routes/cost.routes");

app.use(costRoutes);

if (process.env.NODE_ENV !== "test") {

  app.listen(process.env.PORT, () => {

    console.log(
      `Server running on port ${process.env.PORT}`
    );

  });

}
module.exports = app;