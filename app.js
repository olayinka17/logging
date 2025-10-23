const express = require("express");
const logger = require("./logger/winston");
const morgan = require("./logger/morgan");
const loggerMiddleware = require("./logger.middleware");
const app = express();

app.use(morgan);
app.use(loggerMiddleware);
app.get("/", (req, res) => {
  logger.info("home route requested");
  return res.json({
    message: "welcome to the home routes",
  });
});
app.get("/me", (req, res) => {
  logger.info("/me requested");
  return res.json({
    message: "me successful response",
  });
});
module.exports = app;
