const express = require("express");
const router = express.Router();
const pino = require("pino");

const logger = pino();
const Log = require("../models/log.model");

router.post("/api/logs", async (req, res) => {
  try {
    logger.info({
      message: req.body.message,
      endpoint: req.body.endpoint,
      method: req.body.method,
    });
    const log = await Log.create({
      level: req.body.level,
      message: req.body.message,
      endpoint: req.body.endpoint,
      method: req.body.method,
    });

    res.status(201).json(log);
  } catch (err) {
    res.status(500).json({
      id: 999,
      message: err.message,
    });
  }
});

router.get("/api/logs", async (req, res) => {
  try {
    const logs = await Log.find();

    res.json(logs);
  } catch (err) {
    res.status(500).json({
      id: 999,
      message: err.message,
    });
  }
});

module.exports = router;
