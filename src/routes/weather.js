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
  try {
    const { farm_id } = req.params;

    // 1 Get farm location
    const { data: farm, error: farmError } = await supabase
      .from("farms")
      .select("location")
      .eq("id", farm_id)
      .single();

    if (farmError) {
      return res.status(400).json({ error: farmError.message });
    }

    if (!farm || !farm.location) {
      return res.status(404).json({ error: "Farm not found" });
    }

    // 2 Call OpenWeather API
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 10000); // 10s timeout

    const url = `https://api.openweathermap.org/data/2.5/forecast?q=${farm.location}&appid=${process.env.WEATHER_API_KEY}`;

    const response = await fetch(url, {
      signal: controller.signal,
    });

    clearTimeout(timeout);

    if (!response.ok) {
      return res.status(response.status).json({
        error: "Weather API error",
      });
    }

    const weather = await response.json();

    // 3 Return structured response (frontend-friendly)
    return res.json({
      status: "success",
      location: farm.location,
      data: weather,
    });

  } catch (error) {
    console.error("Weather route error:", error.message);

    if (error.name === "AbortError") {
      return res.status(408).json({ error: "Weather request timeout" });
    }

    return res.status(500).json({
      error: "Internal server error",
    });
  }
});

export default router;