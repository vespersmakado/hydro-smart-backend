import express from "express";
import { createClient } from "@supabase/supabase-js";

const router = express.Router();

const supabase = createClient(
  process.env.SUPABASE_URL,
  process.env.SUPABASE_SERVICE_KEY
);

// Generate fake data
router.post("/generate", async (req, res) => {
  const { sensor_id } = req.body;

  const fakeValue = Math.random() * 100;

  const { data, error } = await supabase
    .from("sensor_data")
    .insert([{
      sensor_id,
      value: fakeValue,
      is_simulated: true
    }]);

  if (error) return res.status(400).json(error);
  res.json({ status: "simulated", data });
});

export default router;