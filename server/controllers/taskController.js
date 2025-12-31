import Task from "../models/Task.js";

// GET USER TASKS
export const getTasks = async (req, res) => {
  const tasks = await Task.find({ user: req.user._id }).sort("-createdAt");
  res.json(tasks);
};

// CREATE TASK
export const createTask = async (req, res) => {
  try {
    const { title } = req.body;

    if (!title) {
      return res.status(400).json({ message: "Title is required" });
    }


    console.log("REQ.USER:", req.user);

    const task = await Task.create({
      title,
      user: req.user._id, 
    });

    res.status(201).json(task);
  } catch (error) {
    console.error("CREATE TASK ERROR:", error.message);
    res.status(500).json({ message: error.message });
  }
};


// UPDATE TASK
export const updateTask = async (req, res) => {
  const task = await Task.findById(req.params.id);
  if (!task || task.user.toString() !== req.user._id.toString()) {
    return res.status(401).json({ message: "Not authorized" });
  }

  const updated = await Task.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true }
  );
  res.json(updated);
};

// DELETE TASK
export const deleteTask = async (req, res) => {
  const task = await Task.findById(req.params.id);
  if (!task || task.user.toString() !== req.user._id.toString()) {
    return res.status(401).json({ message: "Not authorized" });
  }

  await task.deleteOne();
  res.json({ message: "Task deleted" });
};
