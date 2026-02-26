const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("Backend Running...");
});

app.listen(3001, () => {
  console.log("Server started at http://localhost:3001");
});

const db = require("./config/db");

const buildingRoutes = require("./routes/buildings");
app.use("/buildings", buildingRoutes);

const eventRoutes = require("./routes/events");
app.use("/events", eventRoutes);

app.use("/uploads", express.static("uploads"));


const authRoutes = require("./routes/auth");
app.use("/auth", authRoutes);

const labRoutes = require("./routes/labs");
app.use("/labs", labRoutes);

