import express from "express";
import { createClient } from "@supabase/supabase-js";

const router = express.Router();

const supabase = createClient(
  process.env.SUPABASE_URL,
  process.env.SUPABASE_SERVICE_KEY
);

/*
|--------------------------------------------------------------------------
| 1. GENERATE SIMULATED DATA
|--------------------------------------------------------------------------
*/
router.post("/generate", async (req, res) => {
  try {
    const { sensor_id } = req.body;

    if (!sensor_id) {
      return res.status(400).json({
        error: "sensor_id is required",
      });
    }

    // Generate realistic value between 0–100 with 2 decimals
    const fakeValue = Number((Math.random() * 100).toFixed(2));

    const { data, error } = await supabase
      .from("sensor_data")
      .insert([
        {
          sensor_id,
          value: fakeValue,
          is_simulated: true,
        },
      ])
      .select()
      .single();

    if (error) {
      return res.status(400).json({
        error: error.message,
      });
    }

    return res.status(201).json({
      status: "simulated",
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
| 2. GET LATEST SENSOR VALUE
|--------------------------------------------------------------------------
*/
router.get("/latest/:sensor_id", async (req, res) => {
  try {
    const { sensor_id } = req.params;

    if (!sensor_id) {
      return res.status(400).json({
        error: "sensor_id is required",
      });
    }

    const { data, error } = await supabase
      .from("sensor_data")
      .select("*")
      .eq("sensor_id", sensor_id)
      .order("created_at", { ascending: false })
      .limit(1)
      .maybeSingle();

    if (error) {
      return res.status(400).json({
        error: error.message,
      });
    }

    return res.status(200).json(data || null);
  } catch (err) {
    return res.status(500).json({
      error: "Internal server error",
      details: err.message,
    });
  }
});

/*
|--------------------------------------------------------------------------
| 3. GET SENSOR HISTORY (LAST 30 ENTRIES)
|--------------------------------------------------------------------------
*/
router.get("/history/:sensor_id", async (req, res) => {
  try {
    const { sensor_id } = req.params;

    if (!sensor_id) {
      return res.status(400).json({
        error: "sensor_id is required",
      });
    }

    const { data, error } = await supabase
      .from("sensor_data")
      .select("*")
      .eq("sensor_id", sensor_id)
      .order("created_at", { ascending: false })
      .limit(30);

    if (error) {
      return res.status(400).json({
        error: error.message,
      });
    }

    // Reverse so chart displays oldest → newest
    return res.status(200).json(data ? data.reverse() : []);
  } catch (err) {
    return res.status(500).json({
      error: "Internal server error",
      details: err.message,
    });
  }
});

export default router;