require("dotenv").config();
const pino = require("pino");
const logger = pino();
const express = require("express");
const mongoose = require("mongoose");

const app = express();

app.use(express.json());

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log(
      "MongoDB Connected Successfully"
    );
  })
  .catch((err) => {
    console.error(err);
  });

const logRoutes =
  require("./routes/log.routes");

app.use(logRoutes);

if (process.env.NODE_ENV !== "test") {

  app.listen(process.env.PORT, () => {

    console.log(
      `Server running on port ${process.env.PORT}`
    );

  });

}
module.exports = app;