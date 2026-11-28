const express = require("express");
const db = require("../db");

const router = express.Router();

router.get("/", async (req, res) => {
  try {
    const [rows] = await db.query(`
      SELECT
        user_id,
        SUM(points) AS total_points
      FROM points
      GROUP BY user_id
      ORDER BY total_points DESC
    `);

    res.json(rows);

  } catch (error) {
    console.error("Error fetching leaderboard:", error.message);

    res.status(500).json({
      message: "Failed to fetch leaderboard"
    });
  }
});

module.exports = router;