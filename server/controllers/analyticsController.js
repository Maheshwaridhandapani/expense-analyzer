import Expense from '../models/Expense.js';
import Budget from '../models/Budget.js';
import * as ss from 'simple-statistics';

export const getAnalytics = async (req, res) => {
  try {
    const expenses = await Expense.find({ user: req.user.id }).sort({ date: 1 });
    const now = new Date();
    const currentMonth = now.getMonth() + 1;
    const currentYear = now.getFullYear();
    
    // Fetch current budget for simulation
    const budget = await Budget.findOne({ user: req.user.id, month: currentMonth, year: currentYear });
    const budgetAmount = budget ? budget.amount : 0;

    const total = expenses.reduce((acc, curr) => acc + curr.amount, 0);
    
    const categoryTotals = expenses.reduce((acc, curr) => {
      acc[curr.category] = (acc[curr.category] || 0) + curr.amount;
      return acc;
    }, {});

    // 1. Mood Analysis
    const moodData = expenses.reduce((acc, curr) => {
      const m = curr.mood || '😐';
      acc[m] = (acc[m] || 0) + curr.amount;
      return acc;
    }, {});

    // 2. Behavioral Patterns (Weekday vs Weekend)
    let weekdayTotal = 0;
    let weekendTotal = 0;
    expenses.forEach(e => {
        const day = new Date(e.date).getDay();
        if (day === 0 || day === 6) weekendTotal += e.amount;
        else weekdayTotal += e.amount;
    });

    // 3. Hidden Leaks (Small recurring expenses < $15)
    const hiddenLeaks = expenses
        .filter(e => e.amount < 15)
        .reduce((acc, curr) => {
            acc[curr.category] = (acc[curr.category] || 0) + curr.amount;
            return acc;
        }, {});
    const totalHiddenLeaks = Object.values(hiddenLeaks).reduce((a, b) => a + b, 0);

    // 4. Future Lifestyle Simulator (2-Year Projection)
    // Monthly average calculation
    const monthlySpending = {};
    expenses.forEach(e => {
        const mKey = `${new Date(e.date).getMonth()}-${new Date(e.date).getFullYear()}`;
        monthlySpending[mKey] = (monthlySpending[mKey] || 0) + e.amount;
    });
    const avgMonthlySpend = Object.values(monthlySpending).length > 0
        ? Object.values(monthlySpending).reduce((a, b) => a + b, 0) / Object.values(monthlySpending).length
        : 0;
    
    const monthlySaving = Math.max(0, budgetAmount - avgMonthlySpend);
    const twoYearSaving = monthlySaving * 24;

    // Existing Regression Prediction
    let predictedNextMonth = 0;
    if (expenses.length >= 2) {
       const dataPoints = expenses.map((e, index) => [index, e.amount]);
       const line = ss.linearRegression(dataPoints);
       const predict = ss.linearRegressionLine(line);
       predictedNextMonth = Math.max(0, predict(expenses.length));
    }

    const categoryData = Object.keys(categoryTotals).map(key => ({ name: key, amount: categoryTotals[key] }));

    res.json({
      totalExpenses: total,
      categoryData,
      moodData,
      patterns: { weekdayTotal, weekendTotal },
      hiddenLeaks: { total: totalHiddenLeaks, byCategory: hiddenLeaks },
      simulation: { twoYearSaving, monthlySaving, avgMonthlySpend },
      predictions: {
          nextExpensePrediction: predictedNextMonth,
          averageExpense: avgMonthlySpend
      }
    });
    
  } catch (error) {
    console.error("Analytics Error:", error);
    res.status(500).json({ message: error.message });
  }
};
