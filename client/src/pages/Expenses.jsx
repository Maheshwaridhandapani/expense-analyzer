import { useState, useEffect } from "react";
import axios from "axios";
import { Plus, Trash2, Target, Smile, Frown, Angry, Meh, Star } from "lucide-react";
import { useCurrency } from "../context/CurrencyContext";

export default function Expenses() {
  const { currency } = useCurrency();
  const [expenses, setExpenses] = useState([]);
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("Food");
  const [date, setDate] = useState(new Date().toISOString().split("T")[0]);
  const [description, setDescription] = useState("");
  const [mood, setMood] = useState("Neutral");
  
  const moods = [
    { icon: <Smile size={20} />, label: "Happy" },
    { icon: <Frown size={20} />, label: "Sad" },
    { icon: <Angry size={20} />, label: "Stressed" },
    { icon: <Meh size={20} />, label: "Neutral" },
    { icon: <Star size={20} />, label: "Excited" },
  ];
  
  const [budgetAmount, setBudgetAmount] = useState("");
  const [goals, setGoals] = useState([]);
  const [goalName, setGoalName] = useState("");
  const [goalTarget, setGoalTarget] = useState("");
  const [goalDeadline, setGoalDeadline] = useState("");

  const fetchExpenses = async () => {
    try {
      const res = await axios.get("/expenses");
      setExpenses(res.data);
    } catch (err) {
      console.error("Error fetching expenses", err);
    }
  };

  const fetchGoals = async () => {
    try {
      const res = await axios.get("/goals");
      setGoals(res.data);
    } catch (err) {
      console.error("Error fetching goals", err);
    }
  };

  useEffect(() => {
    fetchExpenses();
    fetchGoals();
  }, []);

  const handleAddGoal = async (e) => {
    e.preventDefault();
    try {
      await axios.post("/goals", { 
        name: goalName, 
        targetAmount: Number(goalTarget), 
        deadline: goalDeadline,
        category: "General" 
      });
      fetchGoals();
      setGoalName("");
      setGoalTarget("");
      setGoalDeadline("");
      alert("Goal set! Reverse budgeting protocol active.");
    } catch (err) {
      console.error("Error adding goal", err);
    }
  };

  const handleAddExpense = async (e) => {
    e.preventDefault();
    try {
      await axios.post("/expenses", { amount: Number(amount), category, date, description, mood });
      fetchExpenses();
      setAmount("");
      setDescription("");
      setMood("Neutral");
    } catch (err) {
       console.error("Error adding expense", err);
    }
  };

  const handleDelete = async (id) => {
    try {
      await axios.delete(`/expenses/${id}`);
      fetchExpenses();
    } catch (err) {
      console.error("Error deleting expense", err);
    }
  };

  const handleSetBudget = async (e) => {
    e.preventDefault();
    try {
      const d = new Date();
      await axios.post("/budget", { amount: Number(budgetAmount), month: d.getMonth() + 1, year: d.getFullYear() });
      setBudgetAmount("");
      alert("Budget updated successfully!");
    } catch (err) {
      console.error("Error setting budget", err);
    }
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div>
        <h1 className="text-3xl font-bold text-neo-text dark:text-dark-text tracking-tight">Ledger & Budgets</h1>
        <p className="text-neo-muted dark:text-dark-muted mt-1 font-medium">Record transactions and establish monthly limits.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Forms Col */}
        <div className="space-y-6">
          <div className="card shadow-sm border-t-4 border-t-neo-blue">
            <h3 className="text-lg font-bold mb-6 text-neo-text dark:text-dark-text">New Transaction</h3>
            <form onSubmit={handleAddExpense} className="space-y-5">
              <div>
                <label className="block text-sm font-semibold text-neo-text dark:text-gray-300 mb-1.5">Amount ({currency.symbol})</label>
                <input type="number" required min="0.01" step="0.01" className="input-field" value={amount} onChange={(e) => setAmount(e.target.value)} placeholder="0.00" />
              </div>
              <div>
                <label className="block text-sm font-semibold text-neo-text dark:text-gray-300 mb-1.5">Category</label>
                <select className="input-field" value={category} onChange={(e) => setCategory(e.target.value)}>
                    <option value="Food">Food</option>
                    <option value="Transport">Transport</option>
                    <option value="Entertainment">Entertainment</option>
                    <option value="Utilities">Utilities</option>
                    <option value="Shopping">Shopping</option>
                    <option value="Health">Health</option>
                    <option value="Other">Other</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-semibold text-neo-text dark:text-gray-300 mb-1.5">Date</label>
                <input type="date" required className="input-field" value={date} onChange={(e) => setDate(e.target.value)} />
              </div>
              <div>
                <label className="block text-sm font-semibold text-neo-text dark:text-gray-300 mb-1.5">Description</label>
                <input type="text" className="input-field" value={description} onChange={(e) => setDescription(e.target.value)} placeholder="Optional note" />
              </div>
              <div>
                <label className="block text-sm font-semibold text-neo-text dark:text-gray-300 mb-2.5 tracking-tight uppercase">Mood While Spending</label>
                <div className="flex justify-between gap-2 p-2 bg-neo-bg dark:bg-dark-bg/50 rounded-2xl border border-neo-border dark:border-dark-border shadow-inner">
                  {moods.map((m) => (
                    <button
                      key={m.label}
                      type="button"
                      onClick={() => setMood(m.label)}
                      className={`flex-1 flex flex-col items-center justify-center p-2 rounded-xl transition-all duration-300 ${
                        mood === m.label 
                          ? 'bg-white dark:bg-dark-card shadow-md scale-105 border border-neo-blue/20' 
                          : 'opacity-50 hover:opacity-100 hover:scale-105'
                      }`}
                      title={m.label}
                    >
                      <span className="text-xl mb-1">{m.icon}</span>
                      <span className="text-[10px] font-bold uppercase tracking-tighter text-neo-muted dark:text-dark-muted">{m.label}</span>
                    </button>
                  ))}
                </div>
              </div>

              <button type="submit" className="w-full btn-primary flex justify-center items-center gap-2 mt-4 py-4 rounded-2xl shadow-neo-blue/20">
                <Plus size={18} /> Record Transaction
              </button>
            </form>
          </div>

          <div className="card shadow-sm border-t-4 border-t-neo-purple bg-neo-tint/30 dark:bg-dark-bg/20">
             <h3 className="text-lg font-bold mb-5 text-neo-text dark:text-dark-text">Set Target Budget</h3>
             <form onSubmit={handleSetBudget} className="space-y-5">
              <div>
                <label className="block text-sm font-semibold text-neo-text dark:text-gray-300 mb-1.5">Monthly Limit ({currency.symbol})</label>
                <input type="number" required min="1" step="1" className="input-field" value={budgetAmount} onChange={(e) => setBudgetAmount(e.target.value)} placeholder="e.g. 1500" />
              </div>
              <button type="submit" className="w-full bg-neo-text hover:bg-gray-800 dark:bg-dark-border dark:hover:bg-gray-700 text-white font-medium py-2.5 px-4 rounded-xl transition-all shadow-md active:scale-[0.98]">
                Update Target
              </button>
             </form>
          </div>

          {/* 🎯 Reverse Budgeting (Goal -> System calculates budget) */}
          <div className="card shadow-sm border-t-4 border-t-neo-blue bg-neo-tint/10 dark:bg-dark-bg/10">
             <h3 className="text-lg font-bold mb-5 text-neo-text dark:text-dark-text flex items-center gap-2 tracking-tight">
                <Target size={18} className="text-neo-blue" />
                Reverse Budgeting
             </h3>
             <form onSubmit={handleAddGoal} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-neo-muted dark:text-gray-400 mb-1.5 uppercase tracking-wider">Financial Goal</label>
                <input type="text" required className="input-field py-2 text-sm" value={goalName} onChange={(e) => setGoalName(e.target.value)} placeholder="e.g. Dream House" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-neo-muted dark:text-gray-400 mb-1.5 uppercase tracking-wider">Target ({currency.symbol})</label>
                  <input type="number" required className="input-field py-2 text-sm" value={goalTarget} onChange={(e) => setGoalTarget(e.target.value)} placeholder="0" />
                </div>
                <div>
                  <label className="block text-xs font-bold text-neo-muted dark:text-gray-400 mb-1.5 uppercase tracking-wider">Deadline</label>
                  <input type="date" required className="input-field py-2 text-sm" value={goalDeadline} onChange={(e) => setGoalDeadline(e.target.value)} />
                </div>
              </div>
              <button type="submit" className="w-full btn-primary font-bold py-2.5 px-4 rounded-xl transition-all shadow-lg shadow-neo-blue/20 active:scale-[0.98] text-xs">
                Activate Saving Protocol
              </button>
             </form>

             {goals.length > 0 && (
               <div className="mt-8 space-y-3">
                 <p className="text-[10px] font-black uppercase text-neo-muted tracking-widest border-b border-neo-border dark:border-dark-border pb-1">Current Protocols</p>
                 {goals.map(g => {
                   const daysLeft = Math.ceil((new Date(g.deadline) - new Date()) / (1000 * 60 * 60 * 24));
                   const dailySaving = daysLeft > 0 ? (g.targetAmount / daysLeft) : 0;
                   return (
                     <div key={g._id} className="p-3 bg-white dark:bg-dark-card rounded-xl border border-neo-border dark:border-dark-border shadow-sm group hover:border-neo-blue transition-colors">
                       <div className="flex justify-between items-center mb-1">
                         <span className="text-xs font-bold text-neo-text dark:text-gray-200">{g.name}</span>
                         <span className="text-[10px] font-black text-neo-blue bg-neo-blue/5 px-2 py-0.5 rounded-full">{daysLeft}d left</span>
                       </div>
                       <div className="flex justify-between items-end">
                          <p className="text-[10px] text-neo-muted lowercase tracking-tighter italic">Daily Target:</p>
                          <p className="text-sm font-black text-neo-text dark:text-gray-100">{currency.symbol}{dailySaving.toFixed(2)}</p>
                       </div>
                     </div>
                   );
                 })}
               </div>
             )}
          </div>
        </div>

        {/* List Col */}
        <div className="lg:col-span-2 card shadow-sm">
           <h3 className="text-lg font-bold mb-6 text-neo-text dark:text-dark-text">Transaction History</h3>
           <div className="overflow-x-auto">
             <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-neo-border dark:border-dark-border">
                     <th className="py-3 px-4 text-xs tracking-wider uppercase font-semibold text-neo-muted dark:text-gray-400">Date</th>
                     <th className="py-3 px-4 text-xs tracking-wider uppercase font-semibold text-neo-muted dark:text-gray-400">Category</th>
                     <th className="py-3 px-4 text-xs tracking-wider uppercase font-semibold text-neo-muted dark:text-gray-400">Description</th>
                     <th className="py-3 px-4 text-xs tracking-wider uppercase font-semibold text-neo-muted dark:text-gray-400 text-right">Amount</th>
                     <th className="py-3 px-4 text-xs tracking-wider uppercase font-semibold text-neo-muted dark:text-gray-400 text-center">Action</th>
                  </tr>
                </thead>
                <tbody>
                  {expenses.length > 0 ? expenses.map((expense) => (
                      <tr key={expense._id} className="border-b border-neo-border/50 dark:border-dark-border/50 hover:bg-neo-bg dark:hover:bg-dark-bg/30 transition-colors">
                          <td className="py-4 px-4 text-sm font-medium text-neo-text dark:text-gray-300 whitespace-nowrap">{new Date(expense.date).toLocaleDateString()}</td>
                          <td className="py-4 px-4 text-sm dark:text-gray-300">
                              <span className="bg-neo-tint dark:bg-dark-border text-neo-blue dark:text-gray-300 px-3 py-1.5 rounded-lg text-xs font-semibold">
                                  {expense.category}
                              </span>
                          </td>
                          <td className="py-4 px-4 text-sm text-neo-muted dark:text-gray-400 max-w-[200px] truncate">{expense.description || "—"}</td>
                          <td className="py-4 px-4 text-sm font-bold text-right text-neo-text dark:text-gray-200">{currency.symbol}{expense.amount.toFixed(2)}</td>
                          <td className="py-4 px-4 text-center">
                              <button onClick={() => handleDelete(expense._id)} className="p-2 text-neo-muted hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-500/10 rounded-lg transition-colors group">
                                  <Trash2 size={16} className="group-hover:scale-110 transition-transform" />
                              </button>
                          </td>
                      </tr>
                  )) : (
                      <tr>
                          <td colSpan="5" className="text-center py-12 text-neo-muted dark:text-dark-muted font-medium bg-neo-bg/50 dark:bg-dark-bg/50 rounded-b-xl border-t border-dashed border-neo-border dark:border-dark-border">No transactions recorded.</td>
                      </tr>
                  )}
                </tbody>
             </table>
           </div>
        </div>
      </div>
    </div>
  );
}
