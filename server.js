const express = require("express");
const cors = require("cors");

const app = express();

// Basic middleware
app.use(cors());
app.use(express.static("public"));

// Home route (optional)
app.get("/", (req, res) => {
  res.send("Timestamp Microservice is running");
});

// ✅ Current time endpoint
app.get("/api", (req, res) => {
  const now = new Date();

  res.json({
    unix: now.getTime(),
    utc: now.toUTCString(),
  });
});

// ✅ Timestamp / date endpoint
app.get("/api/:date", (req, res) => {
  let dateParam = req.params.date;

  let date;

  // If numeric → treat as Unix timestamp
  if (!isNaN(dateParam)) {
    date = new Date(parseInt(dateParam));
  } else {
    date = new Date(dateParam);
  }

  // Invalid date check
  if (date.toString() === "Invalid Date") {
    return res.json({ error: "Invalid Date" });
  }

  res.json({
    unix: date.getTime(),
    utc: date.toUTCString(),
  });
});

// Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});