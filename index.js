const express = require("express");

const app = express();
const PORT = 3000;

app.get("/", (req, res) => {
  res.send("🚀 Hello Ashwin! App running locally");
});

app.get("/health", (req, res) => {
  res.json({ status: "OK", environment: "local" });
});

app.listen(PORT, "0.0.0.0", () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
