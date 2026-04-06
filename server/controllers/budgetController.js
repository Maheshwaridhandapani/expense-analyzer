import Budget from '../models/Budget.js';

export const getBudget = async (req, res) => {
  const { month, year } = req.query;
  try {
    const budget = await Budget.findOne({
      user: req.user.id,
      month,
      year
    });
    res.json(budget || { amount: 0, month, year });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const setBudget = async (req, res) => {
  const { amount, month, year } = req.body;
  
  try {
    let budget = await Budget.findOne({ user: req.user.id, month, year });
    
    if (budget) {
      budget.amount = amount;
      await budget.save();
    } else {
      budget = await Budget.create({
        user: req.user.id,
        amount,
        month,
        year
      });
    }
    res.status(201).json(budget);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
