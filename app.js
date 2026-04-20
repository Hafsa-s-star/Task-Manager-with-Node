const {
  addTask,
  viewTasks,
  editTask,
  deleteTask,
} = require("./taskManager");

const command = process.argv[2];

switch (command) {
  case "add":
    addTask(process.argv[3]);
    break;

  case "view":
    viewTasks();
    break;

  case "edit":
    editTask(process.argv[3], process.argv[4]);
    break;

  case "delete":
    deleteTask(process.argv[3]);
    break;

  default:
    console.log("Commands:");
    console.log("node app.js add 'Task name'");
    console.log("node app.js view");
    console.log("node app.js edit <id> 'New name'");
    console.log("node app.js delete <id>");
}