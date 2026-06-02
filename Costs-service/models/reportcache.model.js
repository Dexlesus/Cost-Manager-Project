const mongoose = require("mongoose");

const reportCacheSchema = new mongoose.Schema({
  userid: Number,
  year: Number,
  month: Number,
  report: Object
});

module.exports = mongoose.model(
  "ReportCache",
  reportCacheSchema
);