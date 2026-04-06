import Goal from '../models/Goal.js';

export const getGoals = async (req, res) => {
  try {
    const goals = await Goal.find({ user: req.user.id });
    res.json(goals);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const createGoal = async (req, res) => {
  try {
    const { name, targetAmount, deadline, category } = req.body;
    const goal = await Goal.create({
      user: req.user.id,
      name,
      targetAmount,
      deadline,
      category
    });
    res.status(201).json(goal);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const deleteGoal = async (req, res) => {
    try {
      const goal = await Goal.findById(req.params.id);
      if (!goal || goal.user.toString() !== req.user.id) {
          return res.status(404).json({ message: "Goal not found" });
      }
      await goal.deleteOne();
      res.json({ id: req.params.id });
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
};
