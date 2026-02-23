import express from "express";
import { createClient } from "@supabase/supabase-js";

const router = express.Router();

const supabase = createClient(
  process.env.SUPABASE_URL,
  process.env.SUPABASE_SERVICE_KEY
);

/*
|--------------------------------------------------------------------------
| 1. CREATE AUTOMATION RULE
|--------------------------------------------------------------------------
*/
router.post("/", async (req, res) => {
  try {
    const { device_id, sensor_id, threshold, condition } = req.body;

    if (!device_id || !sensor_id || !threshold || !condition) {
      return res.status(400).json({
        error: "device_id, sensor_id, threshold and condition are required",
      });
    }

    const { data, error } = await supabase
      .from("automation_rules")
      .insert([
        {
          device_id,
          sensor_id,
          threshold,
          condition, // e.g. "below" or "above"
          is_active: true,
        },
      ])
      .select();

    if (error) return res.status(400).json({ error: error.message });

    return res.status(201).json({
      status: "rule_created",
      data,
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
| 2. GET ALL RULES FOR DEVICE
|--------------------------------------------------------------------------
*/
router.get("/:device_id", async (req, res) => {
  try {
    const { device_id } = req.params;

    const { data, error } = await supabase
      .from("automation_rules")
      .select("*")
      .eq("device_id", device_id)
      .order("created_at", { ascending: false });

    if (error) return res.status(400).json({ error: error.message });

    return res.status(200).json(data);
  } catch (err) {
    return res.status(500).json({
      error: "Internal server error",
      details: err.message,
    });
  }
});

/*
|--------------------------------------------------------------------------
| 3. TOGGLE RULE ACTIVE / INACTIVE
|--------------------------------------------------------------------------
*/
router.patch("/:id", async (req, res) => {
  try {
    const { is_active } = req.body;

    if (typeof is_active !== "boolean") {
      return res.status(400).json({
        error: "is_active must be true or false",
      });
    }

    const { data, error } = await supabase
      .from("automation_rules")
      .update({ is_active })
      .eq("id", req.params.id)
      .select();

    if (error) return res.status(400).json({ error: error.message });

    return res.status(200).json({
      status: "rule_updated",
      data,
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
| 4. DELETE RULE
|--------------------------------------------------------------------------
*/
router.delete("/:id", async (req, res) => {
  try {
    const { error } = await supabase
      .from("automation_rules")
      .delete()
      .eq("id", req.params.id);

    if (error) return res.status(400).json({ error: error.message });

    return res.status(200).json({ status: "rule_deleted" });
  } catch (err) {
    return res.status(500).json({
      error: "Internal server error",
      details: err.message,
    });
  }
});

/*
|--------------------------------------------------------------------------
| 5. MANUAL IRRIGATION COMMAND
|--------------------------------------------------------------------------
*/
router.post("/command", async (req, res) => {
  try {
    const { device_id, action } = req.body;

    if (!device_id || !action) {
      return res.status(400).json({
        error: "device_id and action are required",
      });
    }

    const { error } = await supabase
      .from("logs")
      .insert([{ device_id, action, source: "manual" }]);

    if (error) return res.status(400).json({ error: error.message });

    return res.status(200).json({ status: "command_sent" });
  } catch (err) {
    return res.status(500).json({
      error: "Internal server error",
      details: err.message,
    });
  }
});

export default router;