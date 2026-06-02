const express = require("express");
const axios = require("axios");
const router = express.Router();

const ReportCache = require("../models/reportcache.model");

const Cost = require("../models/cost.model");

const categories = ["food", "health", "housing", "sports", "education"];

router.post("/api/add", async (req, res) => {
  try {
    const { description, category, userid, sum, createdAt } = req.body;

    if (!description || !category || !userid || !sum) {
      return res.status(400).json({
        id: 1,
        message: "Missing fields",
      });
    }

    if (!categories.includes(category)) {
      return res.status(400).json({
        id: 2,
        message: "Invalid category",
      });
    }

    if (sum <= 0) {
      return res.status(400).json({
        id: 3,
        message: "Invalid sum",
      });
    }
    if (createdAt) {
      const costDate = new Date(createdAt);

      const today = new Date();

      if (costDate < today) {
        return res.status(400).json({
          id: 5,
          message: "Cannot add costs to past dates",
        });
      }
    }

    let userExists = false;

    try {
      await axios.get(`https://users-service-k1oq.onrender.com/api/users/${userid}`);

      userExists = true;
    } catch (err) {
      userExists = false;
    }

    if (!userExists) {
      return res.status(400).json({
        id: 4,
        message: "User does not exist",
      });
    }

    const cost = await Cost.create({
      description,
      category,
      userid,
      sum,
      createdAt: createdAt || Date.now(),
    });

    res.status(201).json(cost);
  } catch (err) {
    res.status(500).json({
      id: 999,
      message: err.message,
    });
  }
});

router.get("/api/report", async (req, res) => {
  try {
    const userid = Number(req.query.id);
    const year = Number(req.query.year);
    const month = Number(req.query.month);
    const cachedReport = await ReportCache.findOne({
      userid,
      year,
      month,
    });

    if (cachedReport) {
      return res.json(cachedReport.report);
    }

    const costs = await Cost.find({
      userid,
    });

    const report = {
      userid,
      year,
      month,
      costs: [
        { food: [] },
        { health: [] },
        { housing: [] },
        { sports: [] },
        { education: [] },
      ],
    };

    costs.forEach((cost) => {
      const costDate = new Date(cost.createdAt);

      const costYear = costDate.getFullYear();

      const costMonth = costDate.getMonth() + 1;

      if (costYear === year && costMonth === month) {
        const item = {
          sum: cost.sum,
          description: cost.description,
          day: costDate.getDate(),
        };

        const categoryObj = report.costs.find((c) => c[cost.category]);

        categoryObj[cost.category].push(item);
      }
    });
    const today = new Date();

    const currentYear = today.getFullYear();

    const currentMonth = today.getMonth() + 1;

    const isPastMonth =
      year < currentYear || (year === currentYear && month < currentMonth);

    if (isPastMonth) {
      await ReportCache.findOneAndUpdate(
        {
          userid,
          year,
          month,
        },
        {
          report,
        },
        {
          upsert: true,
        },
      );
    }
    res.json(report);
  } catch (err) {
    res.status(500).json({
      id: 999,
      message: err.message,
    });
  }
});
router.get(
  "/api/total/:userid",
  async (req, res) => {

    try {

      const userid =
        Number(req.params.userid);

      const costs =
        await Cost.find({ userid });

      const total =
        costs.reduce(
          (sum, cost) =>
            sum + cost.sum,
          0
        );

      res.json({
        userid,
        total
      });

    } catch (err) {

      res.status(500).json({
        id: 999,
        message: err.message
      });

    }

  }
);
module.exports = router;
