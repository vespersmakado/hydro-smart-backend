import express from "express";

const router = express.Router();

/*
|--------------------------------------------------------------------------
| 1. ESP32 -> Backend (Send Sensor Data)
|--------------------------------------------------------------------------
*/
router.post("/data", async (req, res) => {
  try {
    const { device_uid, value } = req.body;

    if (!device_uid || value === undefined) {
      return res.status(400).json({
        error: "device_uid and value are required",
      });
    }

    console.log("Incoming device data:", {
      device_uid,
      value,
      timestamp: new Date().toISOString(),
    });

    return res.status(200).json({
      status: "received",
    });
  } catch (err) {
    return res.status(500).json({
      error: "Internal server error",
      details: err.message,
    });
  }
});

/*
|--------------------------------------------------------------------------
| 2. Backend -> ESP32 (Send Commands)
|--------------------------------------------------------------------------
*/
router.get("/commands/:device_uid", async (req, res) => {
  try {
    const { device_uid } = req.params;

    if (!device_uid) {
      return res.status(400).json({
        error: "device_uid is required",
      });
    }

    // Placeholder logic
    // Later you can fetch real commands from database
    return res.status(200).json({
      device_uid,
      command: "none",
    });
  } catch (err) {
    return res.status(500).json({
      error: "Internal server error",
      details: err.message,
    });
  }
});

export default router;