const express = require("express");
const cors = require("cors");
const db = require("./db");
const missionRoutes = require("./routes/missionRoutes");
const leaderboardRoutes = require("./routes/leaderboardRoutes");
const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());

app.use("/api/missions", missionRoutes);
app.use("/api/leaderboard", leaderboardRoutes);
app.get("/", (req, res) => {
  res.json({
    message: "EcoTrack Backend is Running!"
  });
});
// Test MySQL connection
app.get("/api/test-db", async (req, res) => {
  try {
    const [rows] = await db.query("SELECT 1 AS test");

    res.json({
      message: "MySQL connection successful!",
      result: rows
    });
  } catch (error) {
    console.error("Database error:", error.message);

    res.status(500).json({
      message: "MySQL connection failed!",
      error: error.message
    });
  }
});

app.listen(PORT, () => {
  console.log(`EcoTrack backend running on http://localhost:${PORT}`);
});