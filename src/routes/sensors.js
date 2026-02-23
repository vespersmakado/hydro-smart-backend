import "dotenv/config";
import express from "express";
import { createClient } from "@supabase/supabase-js";

const router = express.Router();

const supabase = createClient(
  process.env.SUPABASE_URL,
  process.env.SUPABASE_SERVICE_KEY
);

/*
|--------------------------------------------------------------------------
| 0. GET ALL SENSORS  (ADDED - REQUIRED FOR FRONTEND)
|--------------------------------------------------------------------------
*/
router.get("/", async (req, res) => {
  try {
    const { data, error } = await supabase
      .from("sensors")
      .select("*")
      .order("created_at", { ascending: false });

    if (error) {
      return res.status(400).json({ error: error.message });
    }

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
| 0. GET ALL SENSORS
|--------------------------------------------------------------------------
*/
router.get("/", async (req, res) => {
  try {
    const { data, error } = await supabase
      .from("sensors")
      .select("*")
      .order("created_at", { ascending: false });

    if (error) {
      return res.status(400).json({ error: error.message });
    }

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
| 1. REGISTER SENSOR
|--------------------------------------------------------------------------
*/
router.post("/register", async (req, res) => {
  try {
    const { device_id, type } = req.body;

    if (!device_id || !type) {
      return res.status(400).json({
        error: "device_id and type are required",
      });
    }

    const { data, error } = await supabase
      .from("sensors")
      .insert([
        {
          device_id,
          type,
          is_active: true,
          is_approved: false,
        },
      ])
      .select();

    if (error) {
      return res.status(400).json({ error: error.message });
    }

    return res.status(201).json({
      status: "registered",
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
| 2. APPROVE / REJECT SENSOR
|--------------------------------------------------------------------------
*/
router.patch("/:id/approve", async (req, res) => {
  try {
    const { is_approved } = req.body;

    if (typeof is_approved !== "boolean") {
      return res.status(400).json({
        error: "is_approved must be true or false",
      });
    }

    const { data, error } = await supabase
      .from("sensors")
      .update({ is_approved })
      .eq("id", req.params.id)
      .select();

    if (error) {
      return res.status(400).json({ error: error.message });
    }

    return res.status(200).json({
      status: "updated",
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
| 3. ENABLE / DISABLE SENSOR
|--------------------------------------------------------------------------
*/
router.patch("/:id/status", async (req, res) => {
  try {
    const { is_active } = req.body;

    if (typeof is_active !== "boolean") {
      return res.status(400).json({
        error: "is_active must be true or false",
      });
    }

    const { data, error } = await supabase
      .from("sensors")
      .update({ is_active })
      .eq("id", req.params.id)
      .select();

    if (error) {
      return res.status(400).json({ error: error.message });
    }

    return res.status(200).json({
      status: "updated",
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
| 4. DELETE SENSOR
|--------------------------------------------------------------------------
*/
router.delete("/:id", async (req, res) => {
  try {
    const { error } = await supabase
      .from("sensors")
      .delete()
      .eq("id", req.params.id);

    if (error) {
      return res.status(400).json({ error: error.message });
    }

    return res.status(200).json({
      status: "deleted",
    });
  } catch (err) {
    return res.status(500).json({
      error: "Internal server error",
      details: err.message,
    });
  }
});

export default router;