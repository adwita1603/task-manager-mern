const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const taskRoutes = require("./routes/taskRoutes");

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// MongoDB Connection
mongoose.connect("mongodb://127.0.0.1:27017/taskmanager")
.then(() => {
    console.log("MongoDB Connected");
})
.catch((err) => {
    console.log("MongoDB Error:", err);
});

// Test Route
app.get("/", (req, res) => {
    res.send("Backend Running");
});

// Task Routes
app.use("/tasks", taskRoutes);

// Start Server
app.listen(5000, () => {
    console.log("Server Started on Port 5000");
});