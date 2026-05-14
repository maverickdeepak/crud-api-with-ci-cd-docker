const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const usersRouter = require("./routes/users");

const app = express();

app.use(cors());
app.use(helmet());
app.use(express.json());

app.get("/health", (req, res) => {
  res.json({ status: "ok" });
});

app.use("/api/v1/users", usersRouter);

module.exports = app;
