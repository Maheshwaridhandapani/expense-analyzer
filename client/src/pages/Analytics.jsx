import { useState, useEffect } from "react";
import axios from "axios";
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import { Activity, BarChart2 } from "lucide-react";
import { useCurrency } from "../context/CurrencyContext";

export default function Analytics() {
  const { currency } = useCurrency();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAnalytics = async () => {
      try {
        const res = await axios.get("/analytics");
        setData(res.data);
      } catch (err) {
        console.error("Error fetching analytics", err);
      } finally {
        setLoading(false);
      }
    };
    fetchAnalytics();
  }, []);

  if (loading) return <div className="text-center mt-10 text-neo-muted dark:text-dark-muted">Compiling insights...</div>;

  const trendsData = data?.monthlyTrends ? Object.keys(data.monthlyTrends).map(key => ({
      name: key,
      total: data.monthlyTrends[key]
  })) : [];

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div>
        <h1 className="text-3xl font-bold text-neo-text dark:text-dark-text tracking-tight">Insights & Trends</h1>
        <p className="text-neo-muted dark:text-dark-muted mt-1 font-medium">Deep dive into your financial data patterns.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="card shadow-sm border-t-4 border-t-neo-blue">
           <div className="flex items-center gap-3 mb-4">
              <div className="p-2 bg-neo-tint dark:bg-dark-bg text-neo-blue rounded-lg">
                <Activity size={20} />
              </div>
              <h3 className="text-xl font-bold text-neo-text dark:text-dark-text">Trend Projection</h3>
           </div>
           <p className="text-sm text-neo-muted dark:text-dark-muted font-medium">Estimated next expenditure based on linear regression of your history.</p>
           <h2 className="text-4xl font-bold text-neo-text dark:text-dark-text mt-6 tracking-tight">
               {currency.symbol}{data?.predictions?.nextExpensePrediction?.toFixed(2) || '0.00'}
           </h2>
        </div>
        
        <div className="card shadow-sm border-t-4 border-t-neo-purple">
           <div className="flex items-center gap-3 mb-4">
              <div className="p-2 bg-neo-tint dark:bg-dark-bg text-neo-purple rounded-lg">
                <BarChart2 size={20} />
              </div>
              <h3 className="text-xl font-bold text-neo-text dark:text-dark-text">Historical Baseline</h3>
           </div>
           <p className="text-sm text-neo-muted dark:text-dark-muted font-medium">Your global average transaction value across all recorded history.</p>
           <h2 className="text-4xl font-bold text-neo-text dark:text-dark-text mt-6 tracking-tight">
               {currency.symbol}{data?.predictions?.averageExpense?.toFixed(2) || '0.00'}
           </h2>
        </div>
      </div>

      <div className="card shadow-sm">
         <h3 className="text-lg font-bold mb-6 text-neo-text dark:text-dark-text">Cashflow Timeline</h3>
         <div className="h-80">
            {trendsData.length > 0 ? (
                <ResponsiveContainer width="100%" height="100%">
                    <AreaChart
                        data={trendsData}
                        margin={{ top: 10, right: 30, left: 0, bottom: 0 }}
                    >
                        <defs>
                            <linearGradient id="colorTotal" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="5%" stopColor="#6C8CFF" stopOpacity={0.3}/>
                                <stop offset="95%" stopColor="#6C8CFF" stopOpacity={0}/>
                            </linearGradient>
                        </defs>
                        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E5E7EB" strokeOpacity={0.5} />
                        <XAxis dataKey="name" stroke="#6B7280" tick={{ fill: '#6B7280', fontSize: 12 }} tickLine={false} axisLine={false} dy={10} />
                        <YAxis stroke="#6B7280" tick={{ fill: '#6B7280', fontSize: 12 }} tickLine={false} axisLine={false} dx={-10} tickFormatter={(value) => `${currency.symbol}${value}`} />
                        <Tooltip 
                            contentStyle={{ borderRadius: '12px', border: '1px solid #E5E7EB', backgroundColor: '#fff', color: '#1F2937', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                            itemStyle={{ color: '#1F2937', fontWeight: 600 }}
                            formatter={(value) => [`${currency.symbol}${value.toFixed(2)}`, 'Amount']}
                        />
                        <Area type="monotone" dataKey="total" stroke="#6C8CFF" strokeWidth={3} fillOpacity={1} fill="url(#colorTotal)" />
                    </AreaChart>
                </ResponsiveContainer>
            ) : (
                <div className="h-full flex items-center justify-center text-neo-muted dark:text-dark-muted font-medium bg-neo-bg/50 dark:bg-dark-bg/50 rounded-xl border border-dashed border-neo-border dark:border-dark-border">
                    Insufficient historical data for trend mapping.
                </div>
            )}
         </div>
      </div>
    </div>
  );
}
