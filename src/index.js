import 'dotenv/config'
import express from "express";

import deviceRoutes from "./routes/device.js";
import sensorsRoutes from "./routes/sensors.js";
import simulationRoutes from "./routes/simulation.js";
import automationRoutes from "./routes/automation.js";
import notesRoutes from "./routes/notes.js";
import weatherRoutes from "./routes/weather.js";
import logsRoutes from "./routes/logs.js";
import errorsRoutes from "./routes/errors.js";
import notificationsRoutes from "./routes/notifications.js";

const app = express();
app.use(express.json());

app.get("/", (req, res) => {
  res.send("Hydro Smart Backend Running");
});

app.use("/api/device", deviceRoutes);
app.use("/api/sensors", sensorsRoutes);
app.use("/api/simulation", simulationRoutes);
app.use("/api/automation", automationRoutes);
app.use("/api/notes", notesRoutes);
app.use("/api/weather", weatherRoutes);
app.use("/api/logs", logsRoutes);
app.use("/api/errors", errorsRoutes);
app.use("/api/notifications", notificationsRoutes);

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Backend running on port ${PORT}`);
});