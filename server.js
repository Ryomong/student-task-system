const express = require("express");
const path = require("path");

const app = express();

app.get("/", (req, res) => res.sendFile(path.join(__dirname, "index.html")));

app.get("/api/health", (req, res) => {
  res.json({ status: "ok", app: "student-task-system" });
});

const port = process.env.PORT || 3000;

if (require.main === module) {
  app.listen(port, () => console.log("listening on " + port));
}

module.exports = { app };