import express from "express";
const router = express.Router();

// ESP32 -> backend (send data)
router.post("/data", async (req, res) => {
  const { device_uid, value } = req.body;
  console.log(device_uid, value);
  res.json({ status: "received" });
});

// backend -> ESP32 (send commands)
router.get("/commands/:device_uid", async (req, res) => {
  const { device_uid } = req.params;
  res.json({ command: "none" });
});

export default router;