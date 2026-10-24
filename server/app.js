
const express = require("express");
const cors = require("cors");
const path = require("path");
const fs = require("fs/promises");

const app = express();
const PORT = 3001;

app.use(cors());
app.use(express.json());

// Read vocabulary data from the JSON file
const vocabularyFile = path.join(
  __dirname,
  "data",
  "vocabulary.json"
);

// Health check API
app.get("/api/health", (req, res) => {
  res.json({
    status: "ok",
    message: "ICT Vocabulary API is running",
  });
});

// Get all vocabulary entries
app.get("/api/vocabulary", async (req, res) => {
  try {
    const fileContent = await fs.readFile(
      vocabularyFile,
      "utf8"
    );

    const vocabulary = JSON.parse(fileContent);

    res.json(vocabulary);
  } catch (error) {
    console.error("Failed to read vocabulary:", error);

    res.status(500).json({
      error: "Failed to load vocabulary data",
    });
  }
});

app.listen(PORT, () => {
  console.log(`Server is running at http://localhost:${PORT}`);
});
