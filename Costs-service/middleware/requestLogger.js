const axios = require("axios");

async function requestLogger(
  req,
  res,
  next
) {

  if (
    process.env.NODE_ENV === "test"
  ) {

    return next();

  }

  try {

    await axios.post(
      "https://cost-manager-project-1qsy.onrender.com/api/logs",
      {
        level: "info",
        message: "Request received",
        endpoint: req.originalUrl,
        method: req.method
      }
    );

  } catch (err) {

    console.error(
      "Could not save log"
    );

  }

  next();

}

module.exports = requestLogger;