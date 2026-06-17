require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const superheroRoutes = require("./routes/superheroes");

const app = express();
const PORT = process.env.PORT || 4000;
const MONGO_URI = process.env.MONGO_URI || "mongodb://localhost:27017/superheroes_db";
const FRONTEND_PORT = process.env.FRONTEND_PORT || 3000;

// ── Middleware ────────────────────────────────────────────────────────────────
app.use(cors());
app.use(express.json({ limit: "10mb" }));
app.use(express.urlencoded({ extended: true }));

// ── Rutas ─────────────────────────────────────────────────────────────────────
app.use("/api/superheroes", superheroRoutes);

app.get("/api/health", (_req, res) => res.json({ status: "ok" }));

// ── MongoDB ───────────────────────────────────────────────────────────────────
mongoose
  .connect(MONGO_URI)
  .then(() => {
    console.log("✅  Conectado a MongoDB:", MONGO_URI);
    app.listen(PORT, () => {
      console.log("─".repeat(50));
      console.log(`🚀  Backend API:   http://localhost:${PORT}`);
      console.log(`🌐  Frontend SPA:  http://localhost:${FRONTEND_PORT}`);
      console.log("─".repeat(50));
    });
  })
  .catch((err) => {
    console.error("❌  Error conectando a MongoDB:", err.message);
    process.exit(1);
  });
