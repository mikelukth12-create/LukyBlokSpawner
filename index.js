import express from "express";
const app = express();
app.use(express.json());

let lastCommand = null;

// Python bot → Render
app.post("/command", (req, res) => {
  const { command, user } = req.body;

  if (command !== "!luckyblock") {
    return res.status(400).json({ error: "invalid command" });
  }

  lastCommand = {
    command,
    user: user || "unknown",
    time: Date.now()
  };

  console.log("Received:", lastCommand);
  res.json({ status: "ok" });
});

// Roblox → Render (polling)
app.get("/getCommand", (req, res) => {
  res.json(lastCommand || {});
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log("✅ Server running on port", PORT);
});
