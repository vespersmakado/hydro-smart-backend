import express from "express";
import { createClient } from "@supabase/supabase-js";

const router = express.Router();

const supabase = createClient(
  process.env.SUPABASE_URL,
  process.env.SUPABASE_SERVICE_KEY
);

// Create notification (trigger)
router.post("/", async (req, res) => {
  const { user_id, title, message } = req.body;

  const { data, error } = await supabase
    .from("notifications")
    .insert([{ user_id, title, message }]);

  if (error) return res.status(400).json(error);
  res.json({ status: "notification sent" });
});

// Get user notifications
router.get("/", async (req, res) => {
  const { user_id } = req.query;

  const { data, error } = await supabase
    .from("notifications")
    .select("*")
    .eq("user_id", user_id)
    .order("created_at", { ascending: false });

  if (error) return res.status(400).json(error);
  res.json(data);
});

export default router;