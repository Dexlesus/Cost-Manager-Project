const express = require("express");
const axios = require("axios");
const User = require("../models/user.model");
const router = express.Router();

router.post("/api/add", async (req, res) => {
  try {
    const { id, first_name, last_name, birthday } = req.body;

    if (!id || !first_name || !last_name || !birthday) {
      return res.status(400).json({
        id: 1,
        message: "Missing fields",
      });
    }

    const existingUser = await User.findOne({ id });

    if (existingUser) {
      return res.status(400).json({
        id: 2,
        message: "User already exists",
      });
    }

    const user = await User.create({
      id,
      first_name,
      last_name,
      birthday,
    });

    res.status(201).json(user);
  } catch (err) {
    res.status(500).json({
      id: 999,
      message: err.message,
    });
  }
});

router.get("/api/users", async (req, res) => {
  try {
    const users = await User.find();

    res.json(users);
  } catch (err) {
    res.status(500).json({
      id: 999,
      message: err.message,
    });
  }
});

router.get("/api/users/:id", async (req, res) => {
  try {
    const user = await User.findOne({
      id: Number(req.params.id),
    });

    if (!user) {
      return res.status(404).json({
        id: 3,
        message: "User not found",
      });
    }

    let total = 0;
    
    try {
      const totalResponse = await axios.get(
        `https://costs-service-ujsi.onrender.com/api/total/${user.id}`,
      );

      total = totalResponse.data.total;
    } catch (err) {
      total = 0;
    }

    res.json({
      first_name: user.first_name,
      last_name: user.last_name,
      id: user.id,
      total,
    });
  } catch (err) {
    res.status(500).json({
      id: 999,
      message: err.message,
    });
  }
});

module.exports = router;
