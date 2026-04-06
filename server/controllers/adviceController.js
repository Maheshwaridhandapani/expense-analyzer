import Expense from '../models/Expense.js';
import Budget from '../models/Budget.js';

export const getAdvice = async (req, res) => {
  try {
    const userId = req.user.id;
    const now = new Date();
    const currentMonth = now.getMonth() + 1;
    const currentYear = now.getFullYear();

    // 1. Get current month's budget
    const budget = await Budget.findOne({ user: userId, month: currentMonth, year: currentYear });
    
    // 2. Get current month's expenses
    const startOfMonth = new Date(currentYear, currentMonth - 1, 1);
    const endOfMonth = new Date(currentYear, currentMonth, 0, 23, 59, 59);
    
    const expenses = await Expense.find({
      user: userId,
      date: { $gte: startOfMonth, $lte: endOfMonth }
    });

    const totalSpent = expenses.reduce((acc, curr) => acc + curr.amount, 0);
    const budgetAmount = budget ? budget.amount : 0;

    let advice = [];

    // 3. Compare Total vs Budget
    if (budgetAmount > 0) {
      const percentUsed = (totalSpent / budgetAmount) * 100;
      
      if (percentUsed > 100) {
        advice.push({
          type: 'danger',
          key: 'ai.spend_more_than_budget',
          params: { amount: totalSpent - budgetAmount }
        });
      } else if (percentUsed > 80) {
        advice.push({
          type: 'warning',
          key: 'ai.near_budget',
          params: { percent: Math.round(percentUsed) }
        });
      } else if (expenses.length > 0) {
        advice.push({
          type: 'success',
          key: 'ai.on_track',
          params: {}
        });
      }
    }

    // 4. Find Top Category
    if (expenses.length > 0) {
      const categoryTotals = expenses.reduce((acc, curr) => {
        acc[curr.category] = (acc[curr.category] || 0) + curr.amount;
        return acc;
      }, {});

      const topCategory = Object.keys(categoryTotals).reduce((a, b) => categoryTotals[a] > categoryTotals[b] ? a : b);
      
      advice.push({
        type: 'info',
        key: 'ai.top_category',
        params: { category: topCategory, amount: categoryTotals[topCategory] }
      });

      // Saving tip
      advice.push({
        type: 'tip',
        key: 'ai.saving_tip',
        params: { category: topCategory, amount: Math.round(categoryTotals[topCategory] * 0.1) }
      });
    }

    if (advice.length === 0) {
        advice.push({
            type: 'info',
            key: 'ai.empty',
            params: {}
        });
    }

    res.json({ advice });
    
  } catch (error) {
    console.error("Advice Error:", error);
    res.status(500).json({ message: error.message });
  }
};
