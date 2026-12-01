const express = require("express");
const db = require("../db");

const router = express.Router();

router.get("/", async (req, res) => {
  try {
    const [rows] = await db.query(
      "SELECT * FROM missions ORDER BY mission_date ASC"
    );

    res.json(rows);
  } catch (error) {
    console.error("Error fetching missions: ", error.message);

    res.status(500).json({
      message: "Failed to fetch missions"
    });
  }
});
router.post("/", async (req, res) => {
  try {
    const {
      user_id,
      title,
      description,
      mission_date,
      location,
      capacity,
      points
    } = req.body;

    if (
      !user_id ||
      !title ||
      !mission_date ||
      !location ||
      capacity === undefined ||
      points === undefined
    ) {
      return res.status(400).json({
        message:
          "user_id, title, mission_date, location, capacity and points are required"
      });
    }

    const [result] = await db.query(
      `INSERT INTO missions
      (user_id, title, description, mission_date, location, capacity, points, status)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        user_id,
        title,
        description || null,
        mission_date,
        location,
        capacity,
        points,
        "Open"
      ]
    );

    // Verify that the mission was actually saved
    const [rows] = await db.query(
      "SELECT * FROM missions WHERE mission_id = ?",
      [result.insertId]
    );

    if (rows.length === 0) {
      return res.status(500).json({
        message: "Mission insert returned an ID, but mission was not found"
      });
    }

    res.status(201).json({
      message: "Mission created successfully",
      mission: rows[0]
    });

  } catch (error) {
    console.error("Error creating mission:", error.message);

    res.status(500).json({
      message: "Failed to create mission"
    });
  }
});
router.get("/:id", async (req, res) => {
  try {
    const [rows] = await db.query(
      "SELECT * FROM missions WHERE mission_id = ?",
      [req.params.id]
    );

    if (rows.length === 0) {
      return res.status(404).json({
        message: "Mission not found"
      });
    }

    res.json(rows[0]);
  } catch (error) {
    console.error("Error fetching mission:", error.message);

    res.status(500).json({
      message: "Failed to fetch mission"
    });
  }
});
router.post("/:id/join", async (req, res) => {
  try {
    const missionId = req.params.id;
    const { user_id } = req.body;

    if (!user_id) {
      return res.status(400).json({
        message: "user_id is required"
      });
    }

    // Check whether mission exists
    const [missions] = await db.query(
      "SELECT * FROM missions WHERE mission_id = ?",
      [missionId]
    );

    if (missions.length === 0) {
      return res.status(404).json({
        message: "Mission not found"
      });
    }

    const mission = missions[0];

    // Check mission status
    if (mission.status !== "Open") {
      return res.status(400).json({
        message: "This mission is not available for joining"
      });
    }

    // Check whether user already joined
    const [existing] = await db.query(
      "SELECT * FROM mission_participants WHERE mission_id = ? AND user_id = ?",
      [missionId, user_id]
    );

    if (existing.length > 0) {
      return res.status(400).json({
        message: "User already joined this mission"
      });
    }

    // Count current participants
    const [participantCount] = await db.query(
      "SELECT COUNT(*) AS joined_count FROM mission_participants WHERE mission_id = ?",
      [missionId]
    );

    const joinedCount = participantCount[0].joined_count;

    // Check mission capacity
    if (joinedCount >= mission.capacity) {
      return res.status(400).json({
        message: "Mission is full"
      });
    }

    // Join mission
    await db.query(
      "INSERT INTO mission_participants (mission_id, user_id) VALUES (?, ?)",
      [missionId, user_id]
    );

    res.status(201).json({
      message: "Mission joined successfully",
      mission_id: missionId,
      user_id: user_id,
      joined_count: joinedCount + 1,
      capacity: mission.capacity
    });

  } catch (error) {
    console.error("Error joining mission:", error.message);

    res.status(500).json({
      message: "Failed to join mission"
    });
  }
});
router.post("/:id/evidence", async (req, res) => {
  try {
    const missionId = req.params.id;
    const { user_id, image_url, description } = req.body;

    if (!user_id || !image_url) {
      return res.status(400).json({
        message: "user_id and image_url are required"
      });
    }

    // Check whether mission exists
    const [missions] = await db.query(
      "SELECT * FROM missions WHERE mission_id = ?",
      [missionId]
    );

    if (missions.length === 0) {
      return res.status(404).json({
        message: "Mission not found"
      });
    }

    // Check whether user joined the mission
    const [participants] = await db.query(
      "SELECT * FROM mission_participants WHERE mission_id = ? AND user_id = ?",
      [missionId, user_id]
    );

    if (participants.length === 0) {
      return res.status(400).json({
        message: "User has not joined this mission"
      });
    }

    // Save evidence
    const [result] = await db.query(
      `INSERT INTO evidence
      (mission_id, user_id, image_url, description)
      VALUES (?, ?, ?, ?)`,
      [missionId, user_id, image_url, description || null]
    );

    res.status(201).json({
      message: "Evidence submitted successfully",
      evidence_id: result.insertId,
      mission_id: missionId,
      user_id: user_id
    });

  } catch (error) {
    console.error("Error submitting evidence:", error.message);

    res.status(500).json({
      message: "Failed to submit evidence"
    });
  }
});
router.patch("/evidence/:evidenceId/verify", async (req, res) => {
  try {
    const evidenceId = req.params.evidenceId;
    const { status } = req.body;

    // Check status value
    if (!status || !["approved", "rejected"].includes(status)) {
      return res.status(400).json({
        message: "status must be approved or rejected"
      });
    }

    // Check whether evidence exists
    const [evidence] = await db.query(
      "SELECT * FROM evidence WHERE evidence_id = ?",
      [evidenceId]
    );

    if (evidence.length === 0) {
      return res.status(404).json({
        message: "Evidence not found"
      });
    }

    // Check whether evidence is already processed
    if (evidence[0].status !== "pending") {
      return res.status(400).json({
        message: "Evidence has already been processed"
      });
    }

    // Update evidence status
    await db.query(
      `UPDATE evidence
       SET status = ?, verified_at = NOW()
       WHERE evidence_id = ?`,
      [status, evidenceId]
    );

    // Give EcoPoints only when evidence is approved
    if (status === "approved") {

      // Get user_id and mission_id from evidence
      const userId = evidence[0].user_id;
      const missionId = evidence[0].mission_id;

      // Get points from the mission
      const [missions] = await db.query(
        "SELECT points FROM missions WHERE mission_id = ?",
        [missionId]
      );

      if (missions.length === 0) {
        return res.status(404).json({
          message: "Mission not found"
        });
      }

      const missionPoints = missions[0].points;
await db.query(
  `INSERT INTO points
  (user_id, mission_id, points)
  VALUES (?, ?, ?)`,
  [
    userId,
    missionId,
    missionPoints
  ]
);
      return res.json({
        message: "Evidence approved and EcoPoints awarded",
        evidence_id: evidenceId,
        status: status,
        user_id: userId,
        mission_id: missionId,
        points: missionPoints
      });
    }

    // If rejected, do not give points
    res.json({
      message: "Evidence rejected",
      evidence_id: evidenceId,
      status: status
    });

  } catch (error) {
    console.error("Error verifying evidence:", error.message);

    res.status(500).json({
      message: "Failed to verify evidence"
    });
  }
});
module.exports = router;