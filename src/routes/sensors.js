import 'dotenv/config'
import express from "express";
import { createClient } from "@supabase/supabase-js";

const router = express.Router();

const supabase = createClient(
  process.env.SUPABASE_URL,
  process.env.SUPABASE_SERVICE_KEY
);

// 1. Register sensor
router.post("/register", async (req, res) => {
  const { device_id, type } = req.body;

  const { data, error } = await supabase
    .from("sensors")
    .insert([{ device_id, type, is_active: true, is_approved: false }]);

  if (error) return res.status(400).json(error);
  res.json({ status: "registered", data });
});

// 2. Approve / reject sensor
router.patch("/:id/approve", async (req, res) => {
  const { is_approved } = req.body;

  const { data, error } = await supabase
    .from("sensors")
    .update({ is_approved })
    .eq("id", req.params.id);

  if (error) return res.status(400).json(error);
  res.json({ status: "updated", data });
});

// 3. Enable / disable sensor
router.patch("/:id/status", async (req, res) => {
  const { is_active } = req.body;

  const { data, error } = await supabase
    .from("sensors")
    .update({ is_active })
    .eq("id", req.params.id);

  if (error) return res.status(400).json(error);
  res.json({ status: "updated", data });
});

// 4. Remove sensor
router.delete("/:id", async (req, res) => {
  const { error } = await supabase
    .from("sensors")
    .delete()
    .eq("id", req.params.id);

  if (error) return res.status(400).json(error);
  res.json({ status: "deleted" });
});

export default router;