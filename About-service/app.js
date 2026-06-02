require("dotenv").config();

const express = require("express");

const app = express();

app.get("/api/about", (req, res) => {
  
  res.json([
    {
      first_name: process.env.DEV1_FIRST,
      second_name: process.env.DEV1_SECOND
    }
  ]);

});

app.listen(process.env.PORT, () => {

  console.log(
    `Server running on port ${process.env.PORT}`
  );

});
module.exports = app;