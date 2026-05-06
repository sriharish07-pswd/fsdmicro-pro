const express = require("express");
const cors = require("cors");
const fs = require("fs");

const app = express();
const PORT = 5000;
const FILE = "feedback.json";

// Middleware
app.use(cors());
app.use(express.json());
const readData = () => {
  try {
    if (!fs.existsSync(FILE)) return [];
    return JSON.parse(fs.readFileSync(FILE));
  } catch (err) {
    console.error("Read error:", err);
    return [];
  }
};
const writeData = (data) => {
  try {
    fs.writeFileSync(FILE, JSON.stringify(data, null, 2));
  } catch (err) {
    console.error("Write error:", err);
  }
};

// ✅ Health check
app.get("/", (req, res) => {
  res.send("Server is running ✅");
});

// ✅ Submit Feedback
app.post("/submit", (req, res) => {
  const { name, roll, course, subject, rating, teaching, facility, comment, anonymous } = req.body;

  // 🔒 Basic validation
  if (!course || !subject || !rating) {
    return res.status(400).json({ error: "Missing required fields" });
  }

  const data = readData();

  const newEntry = {
    name: anonymous ? "Anonymous" : name,
    roll: anonymous ? "Hidden" : roll,
    course,
    subject,
    rating,
    teaching,
    facility,
    comment,
    date: new Date().toISOString()
  };

  data.push(newEntry);
  writeData(data);

  res.json({ success: true });
});
app.post("/admin", (req, res) => {
  const { password } = req.body;
  
  if (password !== "admin123") {
    return res.status(401).json({ error: "Unauthorized" });
  }
  res.json(readData());
});
app.delete("/clear", (req, res) => {
  writeData([]);
  res.json({ success: true });
});
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});