import { useState, useEffect } from "react";
import axios from "axios";
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from "recharts";
import { TrendingUp, TrendingDown, DollarSign, Wallet, Target } from "lucide-react";
import { useTranslation } from "react-i18next";
import { useCurrency } from "../context/CurrencyContext";
import AIAdvisor from "../components/AIAdvisor";
import FuturisticInsights from "../components/FuturisticInsights";

export default function Dashboard() {
  const { t } = useTranslation();
  const { currency } = useCurrency();
  const [analytics, setAnalytics] = useState(null);
  const [budget, setBudget] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const date = new Date();
        const [analyticsRes, budgetRes] = await Promise.all([
          axios.get("/analytics"),
          axios.get(`/budget?month=${date.getMonth() + 1}&year=${date.getFullYear()}`)
        ]);
        setAnalytics(analyticsRes.data);
        setBudget(budgetRes.data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const COLORS = ['#6C8CFF', '#A78BFA', '#F472B6', '#34D399', '#FB923C', '#9CA3AF'];

  if (loading) return (
    <div className="flex items-center justify-center min-h-[400px]">
      <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-neo-blue"></div>
    </div>
  );

  const totalExpenses = analytics?.totalExpenses || 0;
  const budgetAmount = budget?.amount || 0;
  const remaining = budgetAmount - totalExpenses;
  const budgetPercentage = budgetAmount > 0 ? (totalExpenses / budgetAmount) * 100 : 0;

  return (
    <div className="space-y-10 animate-in fade-in duration-700 pb-10">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-4xl font-bold text-neo-text dark:text-dark-text tracking-tighter">
            {t('dashboard.welcome')}, <span className="text-gradient">User</span>
          </h1>
          <p className="text-neo-muted dark:text-dark-muted mt-2 font-medium tracking-tight opacity-70 italic uppercase text-[10px]">Vault Intelligence Protocol Active</p>
        </div>
      </div>

      {/* 🧠 Revolutionary AI Insights Row */}
      <FuturisticInsights data={analytics} />

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="card-glass flex flex-col p-8 space-y-6 group hover:translate-y-[-2px] transition-all bg-white/40 dark:bg-dark-card/40 backdrop-blur-xl border border-white/20 dark:border-white/5 rounded-3xl shadow-xl shadow-neo-blue/5">
          <div className="flex justify-between items-start">
            <div className="p-3 bg-neo-blue/10 text-neo-blue rounded-2xl border border-neo-blue/20 group-hover:scale-110 group-hover:rotate-3 transition-transform">
              <DollarSign size={24} />
            </div>
            <span className="text-[10px] font-bold text-neo-blue uppercase tracking-widest bg-neo-blue/5 px-2 py-1 rounded-full">Liquid Cash Flow</span>
          </div>
          <div>
             <h3 className="text-4xl font-bold text-neo-text dark:text-dark-text tracking-tighter">{currency.symbol}{totalExpenses.toLocaleString(undefined, { minimumFractionDigits: 2 })}</h3>
             <p className="text-xs text-neo-muted dark:text-dark-muted font-bold mt-2 uppercase tracking-[0.2em]">{t('dashboard.total_balance')}</p>
          </div>
        </div>

        <div className="card-glass flex flex-col p-8 space-y-6 group hover:translate-y-[-2px] transition-all bg-white/40 dark:bg-dark-card/40 backdrop-blur-xl border border-white/20 dark:border-white/5 rounded-3xl shadow-xl shadow-neo-purple/5">
          <div className="flex justify-between items-start">
            <div className="p-3 bg-neo-purple/10 text-neo-purple rounded-2xl border border-neo-purple/20 group-hover:scale-110 group-hover:rotate-3 transition-transform">
              <Target size={24} />
            </div>
            <span className="text-[10px] font-bold text-neo-purple uppercase tracking-widest bg-neo-purple/5 px-2 py-1 rounded-full">Target Allocation</span>
          </div>
          <div>
            <h3 className="text-4xl font-bold text-neo-text dark:text-dark-text tracking-tighter">{currency.symbol}{budgetAmount.toLocaleString(undefined, { minimumFractionDigits: 2 })}</h3>
            <p className="text-xs text-neo-muted dark:text-dark-muted font-bold mt-2 uppercase tracking-[0.2em]">{t('dashboard.monthly_budget')}</p>
          </div>
        </div>

        <div className="card-glass flex flex-col p-8 space-y-6 group hover:translate-y-[-2px] transition-all bg-white/40 dark:bg-dark-card/40 backdrop-blur-xl border border-white/20 dark:border-white/5 rounded-3xl shadow-xl shadow-neo-blue/5">
          <div className="flex justify-between items-start">
            <div className={`p-3 rounded-2xl border group-hover:scale-110 group-hover:rotate-3 transition-transform ${remaining >= 0 ? 'bg-green-500/10 text-green-500 border-green-500/20' : 'bg-red-500/10 text-red-500 border-red-500/20'}`}>
              {remaining >= 0 ? <TrendingUp size={24} /> : <TrendingDown size={24} />}
            </div>
            <span className={`text-[10px] font-bold uppercase tracking-widest px-2 py-1 rounded-full ${remaining >= 0 ? 'bg-green-500/10 text-green-500' : 'bg-red-500/10 text-red-500'}`}>Surplus Delta</span>
          </div>
          <div>
            <h3 className={`text-4xl font-bold tracking-tighter ${remaining < 0 ? 'text-red-500' : 'text-neo-text dark:text-dark-text'}`}>{currency.symbol}{remaining.toLocaleString(undefined, { minimumFractionDigits: 2 })}</h3>
            <p className="text-xs text-neo-muted dark:text-dark-muted font-bold mt-2 uppercase tracking-[0.2em]">Current Runway</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main AI Advisor Section */}
        <div className="lg:col-span-1">
          <AIAdvisor />
        </div>

        {/* Budget Progress & Analytics */}
        <div className="lg:col-span-2 space-y-8">
          {budgetAmount > 0 && (
            <div className="card-glass p-8 space-y-6 shadow-xl shadow-neo-blue/5 rounded-3xl">
              <div className="flex justify-between items-end">
                <div>
                  <h3 className="font-bold text-neo-text dark:text-dark-text uppercase tracking-widest text-sm opacity-60">Resource Utilization</h3>
                  <p className="text-xs text-neo-muted dark:text-dark-muted font-medium mt-1">Real-time depletion tracking</p>
                </div>
                <div className="text-right">
                  <span className={`text-2xl font-black bg-primary-gradient bg-clip-text text-transparent`}>
                    {budgetPercentage.toFixed(1)}%
                  </span>
                </div>
              </div>
              <div className="w-full bg-neo-bg dark:bg-dark-bg/50 border border-neo-border dark:border-dark-border rounded-full h-4 overflow-hidden p-1 shadow-inner">
                <div 
                  className={`h-full rounded-full transition-all duration-1000 ${budgetPercentage >= 100 ? 'bg-red-500 shadow-[0_0_15px_rgba(239,68,68,0.5)]' : budgetPercentage >= 80 ? 'bg-orange-400' : 'bg-primary-gradient shadow-[0_0_15px_rgba(108,140,255,0.3)]'}`}
                  style={{ width: `${Math.min(budgetPercentage, 100)}%` }}
                />
              </div>
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="card-glass shadow-xl shadow-neo-blue/5 p-8 rounded-3xl overflow-hidden">
              <h3 className="text-lg font-bold mb-8 text-neo-text dark:text-dark-text uppercase tracking-[0.2em] text-center">Category Distribution</h3>
              <div className="h-72">
                {analytics?.categoryData?.length > 0 ? (
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={analytics.categoryData}
                        cx="50%"
                        cy="50%"
                        innerRadius={70}
                        outerRadius={95}
                        paddingAngle={5}
                        dataKey="amount"
                        stroke="none"
                      >
                        {analytics.categoryData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} cornerRadius={4} />
                        ))}
                      </Pie>
                      <Tooltip 
                        formatter={(value) => `${currency.symbol}${value.toFixed(2)}`}
                        contentStyle={{ borderRadius: '24px', border: 'none', backgroundColor: '#fff', color: '#1F2937', boxShadow: '0 20px 40px -10px rgb(0 0 0 / 0.1)' }}
                      />
                      <Legend iconType="circle" />
                    </PieChart>
                  </ResponsiveContainer>
                ) : (
                    <div className="h-full flex items-center justify-center text-neo-muted dark:text-dark-muted font-medium italic opacity-50">Null Sequence Detected</div>
                )}
              </div>
            </div>

            <div className="card-glass shadow-xl shadow-neo-blue/5 flex flex-col p-8 rounded-3xl border border-white/20">
                <h3 className="text-lg font-bold mb-2 text-neo-text dark:text-dark-text uppercase tracking-[0.2em] text-center">Financial Forecast</h3>
                <p className="text-[10px] text-neo-muted dark:text-dark-muted font-bold mb-10 text-center uppercase tracking-tighter italic opacity-60">Neural Network Historical projections</p>
                
                <div className="space-y-6 flex-1 flex flex-col justify-center">
                    <div className="p-6 rounded-3xl border border-neo-border bg-neo-bg/40 dark:border-dark-border dark:bg-dark-bg/40 flex justify-between items-center transition-all hover:bg-white hover:shadow-lg duration-500">
                        <div>
                            <p className="text-xs text-neo-muted dark:text-dark-muted font-bold mb-1 uppercase tracking-widest">Next Posting</p>
                            <p className="text-[10px] text-gray-400 dark:text-gray-500 uppercase font-bold">Trend Velocity</p>
                        </div>
                        <h4 className="text-3xl font-black bg-primary-gradient bg-clip-text text-transparent">
                            {currency.symbol}{analytics?.predictions?.nextExpensePrediction?.toFixed(2) || '0.00'}
                        </h4>
                    </div>
                    
                    <div className="p-6 rounded-3xl border border-neo-border bg-neo-bg/20 dark:border-dark-border dark:bg-dark-bg/20 flex justify-between items-center transition-all hover:bg-white hover:shadow-lg duration-500">
                        <div>
                            <p className="text-xs text-neo-muted dark:text-dark-muted font-bold mb-1 uppercase tracking-widest">Monthly Bias</p>
                            <p className="text-[10px] text-gray-400 dark:text-gray-500 uppercase font-bold">Historical Mean</p>
                        </div>
                        <h4 className="text-3xl font-black text-neo-text dark:text-dark-text">
                            {currency.symbol}{analytics?.predictions?.averageExpense?.toFixed(2) || '0.00'}
                        </h4>
                    </div>
                </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
