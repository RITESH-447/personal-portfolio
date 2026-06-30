const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

// Connect to MongoDB (Replace with your actual MongoDB URI string later)
const MONGO_URI = process.env.MONGO_URI || "mongodb://localhost:27017/portfolio";
mongoose.connect(MONGO_URI)
  .then(() => console.log("Connected to MongoDB Atlas"))
  .catch(err => console.error("MongoDB connection error:", err));

// Define Project Schema & Model
const projectSchema = new mongoose.Schema({
  title: String,
  description: String,
  technologies: [String],
  liveLink: String,
  githubLink: String
});
const Project = mongoose.model('Project', projectSchema);

// API Route to fetch projects
app.get('/api/projects', async (req, res) => {
  try {
    const projects = await Project.find();
    res.json(projects);
  } catch (error) {
    res.status(500).json({ message: "Error fetching projects" });
  }
});

// Start Server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});