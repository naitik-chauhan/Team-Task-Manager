const Project = require('../models/Project');

const createProject = async (req, res) => {
  try {
    const { title, description, members } = req.body;
    
    const project = new Project({
      title,
      description,
      members,
      createdBy: req.user._id
    });

    const createdProject = await project.save();
    res.status(201).json(createdProject);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getProjects = async (req, res) => {
  try {
    let projects;
    // Admin can see projects they created, members see projects they are part of
    if (req.user.role === 'Admin') {
      projects = await Project.find({ createdBy: req.user._id }).populate('members', 'name email');
    } else {
      projects = await Project.find({ members: req.user._id }).populate('createdBy', 'name email');
    }
    res.json(projects);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getProjectById = async (req, res) => {
  try {
    const project = await Project.findById(req.params.id)
      .populate('members', 'name email role')
      .populate('createdBy', 'name email');

    if (project) {
      res.json(project);
    } else {
      res.status(404).json({ message: 'Project not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const updateProjectMembers = async (req, res) => {
  try {
    const { members } = req.body;
    const project = await Project.findById(req.params.id);

    if (project) {
      project.members = members;
      const updatedProject = await project.save();
      res.json(updatedProject);
    } else {
      res.status(404).json({ message: 'Project not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { createProject, getProjects, getProjectById, updateProjectMembers };
