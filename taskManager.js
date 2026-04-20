const fs = require("fs");

const FILE = "tasks.json";

// Read tasks
function readTasks(callback) {
  fs.readFile(FILE, "utf8", (err, data) => {
    if (err) return callback(err);

    let tasks;
    try {
      tasks = JSON.parse(data || "[]");
    } catch (e) {
      return callback("Invalid JSON format");
    }

    callback(null, tasks);
  });
}

// Write tasks
function writeTasks(tasks, callback) {
  fs.writeFile(FILE, JSON.stringify(tasks, null, 2), (err) => {
    if (err) return callback(err);
    callback(null);
  });
}

// 1️⃣ Create Task
function addTask(title) {
  readTasks((err, tasks) => {
    if (err) return console.error("Error reading file:", err);

    const newTask = {
      id: Date.now(),
      title,
    };

    tasks.push(newTask);

    writeTasks(tasks, (err) => {
      if (err) return console.error("Error writing file:", err);
      console.log("✅ Task added:", newTask);
    });
  });
}

// 2️⃣ View Tasks
function viewTasks() {
  readTasks((err, tasks) => {
    if (err) return console.error("Error:", err);

    console.log("\n📋 All Tasks:");
    tasks.forEach((task) => {
      console.log(`ID: ${task.id} | ${task.title}`);
    });
  });
}

// 3️⃣ Edit Task
function editTask(id, newTitle) {
  readTasks((err, tasks) => {
    if (err) return console.error(err);

    const task = tasks.find((t) => t.id == id);

    if (!task) return console.log("❌ Task not found");

    task.title = newTitle;

    writeTasks(tasks, (err) => {
      if (err) return console.error(err);
      console.log("✏️ Task updated");
    });
  });
}

// 4️⃣ Delete Task
function deleteTask(id) {
  readTasks((err, tasks) => {
    if (err) return console.error(err);

    const newTasks = tasks.filter((t) => t.id != id);

    writeTasks(newTasks, (err) => {
      if (err) return console.error(err);
      console.log("🗑️ Task deleted");
    });
  });
}

// Export functions
module.exports = {
  addTask,
  viewTasks,
  editTask,
  deleteTask,
};