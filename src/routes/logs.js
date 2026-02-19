import express from "express";
import { createClient } from "@supabase/supabase-js";

const router = express.Router();

const supabase = createClient(
  process.env.SUPABASE_URL,
  process.env.SUPABASE_SERVICE_KEY
);

// Log any action
router.post("/", async (req, res) => {
  const { user_id, device_id, action, source } = req.body;

  const { data, error } = await supabase
    .from("logs")
    .insert([{ user_id, device_id, action, source }]);

  if (error) return res.status(400).json(error);
  res.json({ status: "logged" });
});

// Get user history
router.get("/history", async (req, res) => {
  const { user_id } = req.query;

  const { data, error } = await supabase
    .from("logs")
    .select("*")
    .eq("user_id", user_id)
    .order("created_at", { ascending: false });

  if (error) return res.status(400).json(error);
  res.json(data);
});

export default router;