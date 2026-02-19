import express from "express";
import { createClient } from "@supabase/supabase-js";

const router = express.Router();

const supabase = createClient(
  process.env.SUPABASE_URL,
  process.env.SUPABASE_SERVICE_KEY
);

// App sends command (manual control)
router.post("/command", async (req, res) => {
  const { device_id, action } = req.body;

  const { data, error } = await supabase
    .from("logs")
    .insert([{ device_id, action, source: "manual" }]);

  if (error) return res.status(400).json(error);
  res.json({ status: "command sent" });
});

// Device asks what to do (automatic)
router.get("/rules/:device_id", async (req, res) => {
  const { device_id } = req.params;

  const { data, error } = await supabase
    .from("automation_rules")
    .select("*")
    .eq("device_id", device_id)
    .eq("is_active", true);

  if (error) return res.status(400).json(error);
  res.json({ rules: data });
});

export default router;