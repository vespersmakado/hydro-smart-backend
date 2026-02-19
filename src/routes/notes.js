import express from "express";
import { createClient } from "@supabase/supabase-js";

const router = express.Router();

const supabase = createClient(
  process.env.SUPABASE_URL,
  process.env.SUPABASE_SERVICE_KEY
);

// Create note
router.post("/", async (req, res) => {
  const { user_id, farm_id, content } = req.body;

  const { data, error } = await supabase
    .from("notes")
    .insert([{ user_id, farm_id, content }]);

  if (error) return res.status(400).json(error);
  res.json(data);
});

// Edit note
router.put("/:id", async (req, res) => {
  const { content } = req.body;

  const { data, error } = await supabase
    .from("notes")
    .update({ content })
    .eq("id", req.params.id);

  if (error) return res.status(400).json(error);
  res.json(data);
});

// Delete note
router.delete("/:id", async (req, res) => {
  const { error } = await supabase
    .from("notes")
    .delete()
    .eq("id", req.params.id);

  if (error) return res.status(400).json(error);
  res.json({ status: "deleted" });
});

export default router;