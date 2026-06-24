import "dotenv/config";
import express from "express";
import multer from "multer";
import fs from "fs";
import path from "path";
import cors from "cors";

import { routeIntent } from "./orchestrator.js";
import { generateImage, editImage } from "./ai.js";

const app = express();
const PORT = process.env.PORT || 3000;

// --------------------
// CORE MIDDLEWARE
// --------------------
app.use(cors());
app.use(express.json());

app.use("/outputs", express.static(path.resolve("outputs")));
app.use("/uploads", express.static(path.resolve("uploads")));

const upload = multer({ dest: "uploads/" });

// --------------------
// HEALTH
// --------------------
app.get("/health", (req, res) => {
  res.json({
    status: "ok",
    uptime: process.uptime(),
  });
});

// --------------------
// ROUTES DEBUG
// --------------------
app.get("/routes", (req, res) => {
  res.json({
    routes: ["GET /health", "GET /routes", "POST /process"],
  });
});

// --------------------
// MAIN AI ROUTE
// --------------------
app.post("/process", upload.single("image"), async (req, res) => {
  try {
    console.log("\n--- NEW REQUEST ---");
    console.log("Prompt:", req.body.prompt);
    console.log("Has image:", !!req.file);

    const prompt = req.body.prompt;
    if (!prompt) {
      return res.status(400).json({ error: "Missing prompt" });
    }

    const imageFile = req.file;

    const decision = await routeIntent(prompt, !!imageFile);

    console.log("Route decision:", decision);

    let outputFile;

    if (decision.mode === "generate") {
      outputFile = await generateImage(decision.prompt);
    }

    if (decision.mode === "edit") {
      if (!imageFile) {
        return res.status(400).json({ error: "Edit requires image" });
      }

      outputFile = await editImage(imageFile.path, decision.prompt);

      fs.unlinkSync(imageFile.path);
    }

    const url = outputFile
      ? `http://localhost:${PORT}/outputs/${path.basename(outputFile)}`
      : null;

    console.log("Output file:", outputFile);
    console.log("URL:", url);

    res.json({
      success: true,
      mode: decision.mode,
      prompt: decision.prompt,
      file: outputFile,
      url,
    });

  } catch (err) {
    console.error("PROCESS ERROR:", err);
    res.status(500).json({
      error: err.message,
    });
  }
});

// --------------------
app.listen(PORT, () => {
  console.log(`Server running → http://localhost:${PORT}`);
});