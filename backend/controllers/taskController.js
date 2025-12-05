const Task = require("../models/taskModel");

// POST → create
const Store = async (req, res) => {
  try {
    const { category, title } = req.body;
    await Task.create({ category, title });

    res.json({
      success: true,
      message: "Task has been created!"
    });
  } catch (error) {
    res.json({ success: false, error: error.message });
  }
};

// GET → fetch all
const Get = async (req, res) => {
  try {
    const tasks = await Task.find();
    res.json({
      success: true,
      tasks,
    });
  } catch (error) {
    res.json({ success: false, error: error.message });
  }
};

// DELETE → delete by id
const Delete = async (req, res) => {
  try {
    const { id } = req.params;
    await Task.findByIdAndDelete(id);

    res.json({
      success: true,
      message: "Task has been deleted!"
    });
  } catch (error) {
    res.json({ success: false, error: error.message });
  }
};

// PUT → update task by id
const Update = async (req, res) => {
  try {
    const { id } = req.params;
    const { category, title } = req.body;

    await Task.findByIdAndUpdate(id, { category, title });

    res.json({
      success: true,
      message: "Task has been updated!"
    });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

module.exports = { Store, Get, Delete, Update };
