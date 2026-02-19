import express from "express";
import fetch from "node-fetch";
import { createClient } from "@supabase/supabase-js";

const router = express.Router();

const supabase = createClient(
  process.env.SUPABASE_URL,
  process.env.SUPABASE_SERVICE_KEY
);

// Get weather for a farm
router.get("/farm/:farm_id", async (req, res) => {
  const { farm_id } = req.params;

  const { data: farm } = await supabase
    .from("farms")
    .select("location")
    .eq("id", farm_id)
    .single();

  if (!farm) return res.status(404).json({ error: "Farm not found" });

  const url = `https://api.openweathermap.org/data/2.5/forecast?q=${farm.location}&appid=${process.env.WEATHER_API_KEY}`;

  const response = await fetch(url);
  const weather = await response.json();

  res.json(weather);
});

export default router;