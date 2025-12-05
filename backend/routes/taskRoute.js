const app = require("express")();
const { Store, Get, Delete, Update } = require("../controllers/taskController");

app.post("/", Store);
app.get("/", Get);
app.delete("/:id", Delete);
app.put("/:id", Update);

module.exports = app;
