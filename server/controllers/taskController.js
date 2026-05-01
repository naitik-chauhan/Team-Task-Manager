const Task = require('../models/Task');

const createTask = async (req, res) => {
  try {
    const { title, description, assignedTo, deadline, projectId } = req.body;

    const task = new Task({
      title,
      description,
      assignedTo,
      deadline,
      projectId
    });

    const createdTask = await task.save();
    res.status(201).json(createdTask);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getTasksByProject = async (req, res) => {
  try {
    const tasks = await Task.find({ projectId: req.params.projectId }).populate('assignedTo', 'name email');
    res.json(tasks);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const updateTaskStatus = async (req, res) => {
  try {
    const { status } = req.body;
    const task = await Task.findById(req.params.id);

    if (!task) {
      return res.status(404).json({ message: 'Task not found' });
    }

    // Check if user is assigned to this task or is Admin
    if (req.user.role !== 'Admin' && task.assignedTo.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Not authorized to update this task' });
    }

    task.status = status;
    const updatedTask = await task.save();
    res.json(updatedTask);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getMyTasks = async (req, res) => {
  try {
    // Both admin and member might want to see tasks assigned to them, 
    // or Admin might want to see all tasks across their projects.
    // For simplicity, dashboard shows tasks based on user role.
    let tasks;
    if (req.user.role === 'Admin') {
      // Admin might want to see tasks across projects they created.
      // But let's keep it simple: fetch tasks where assignedTo is the admin,
      // or fetch all tasks for projects created by this admin (more complex query).
      // Here we just fetch tasks assigned to the current user to keep dashboard unified.
      tasks = await Task.find({ assignedTo: req.user._id }).populate('projectId', 'title');
    } else {
      tasks = await Task.find({ assignedTo: req.user._id }).populate('projectId', 'title');
    }
    
    res.json(tasks);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getDashboardStats = async (req, res) => {
    try {
      let tasksQuery = { assignedTo: req.user._id };
      
      const tasks = await Task.find(tasksQuery);
      
      const total = tasks.length;
      const completed = tasks.filter(t => t.status === 'Completed').length;
      const pending = tasks.filter(t => t.status === 'Pending' || t.status === 'In Progress').length;
      
      const now = new Date();
      const overdue = tasks.filter(t => t.status !== 'Completed' && t.deadline && new Date(t.deadline) < now).length;
      
      res.json({ total, completed, pending, overdue });
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
};

module.exports = { createTask, getTasksByProject, updateTaskStatus, getMyTasks, getDashboardStats };
