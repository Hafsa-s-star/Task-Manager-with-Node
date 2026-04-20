const express = require("express");
const fs = require("fs");

const app = express();
const PORT = 3000;
const FILE = "tasks.json";

app.use(express.json());

// Read Tasks
function readTasks(callback) {
  fs.readFile(FILE, "utf8", (err, data) => {
    if (err) return callback(err);
    const tasks = JSON.parse(data || "[]");
    callback(null, tasks);
  });
}

// Write Tasks
function writeTasks(tasks, callback) {
  fs.writeFile(FILE, JSON.stringify(tasks, null, 2), (err) => {
    if (err) return callback(err);
    callback(null);
  });
}


// ➕ CREATE TASK
app.post("/tasks", (req, res) => {
  const { title } = req.body;

  if (!title) return res.status(400).json({ error: "Title is required" });

  readTasks((err, tasks) => {
    if (err) return res.status(500).json({ error: err });

    const newTask = {
      id: Date.now(),
      title,
    };

    tasks.push(newTask);

    writeTasks(tasks, (err) => {
      if (err) return res.status(500).json({ error: err });

      res.json({ message: "Task added", task: newTask });
    });
  });
});


// 📋 GET ALL TASKS
app.get("/tasks", (req, res) => {
  readTasks((err, tasks) => {
    if (err) return res.status(500).json({ error: err });

    res.json(tasks);
  });
});


// ✏️ EDIT TASK
app.put("/tasks/:id", (req, res) => {
  const id = req.params.id;
  const { title } = req.body;

  readTasks((err, tasks) => {
    if (err) return res.status(500).json({ error: err });

    const task = tasks.find((t) => t.id == id);

    if (!task) return res.status(404).json({ error: "Task not found" });

    task.title = title;

    writeTasks(tasks, (err) => {
      if (err) return res.status(500).json({ error: err });

      res.json({ message: "Task updated", task });
    });
  });
});


// 🗑️ DELETE TASK
app.delete("/tasks/:id", (req, res) => {
  const id = req.params.id;

  readTasks((err, tasks) => {
    if (err) return res.status(500).json({ error: err });

    const newTasks = tasks.filter((t) => t.id != id);

    writeTasks(newTasks, (err) => {
      if (err) return res.status(500).json({ error: err });

      res.json({ message: "Task deleted" });
    });
  });
});


// START SERVER
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});