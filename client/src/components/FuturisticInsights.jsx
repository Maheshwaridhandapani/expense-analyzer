import { useTranslation } from 'react-i18next';
import { useCurrency } from '../context/CurrencyContext';
import { TrendingUp, AlertTriangle, CloudSun, Coffee, Zap, Calendar } from 'lucide-react';

const FuturisticInsights = ({ data }) => {
  const { t } = useTranslation();
  const { currency } = useCurrency();

  if (!data) return null;

  const { moodData, patterns, hiddenLeaks, simulation } = data;

  // Find most expensive mood
  const topMood = Object.keys(moodData || {}).reduce((a, b) => moodData[a] > moodData[b] ? a : b, '😐');
  const moodImpact = moodData[topMood] || 0;

  // Calculate weekend spike
  const total = (patterns?.weekdayTotal || 0) + (patterns?.weekendTotal || 0);
  const weekendPercent = total > 0 ? (patterns.weekendTotal / total) * 100 : 0;
  const isWeekendSpike = weekendPercent > 40; // Weekend is only 2/7 days (28%), so >40% is a spike

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {/* 🧠 Emotion-Based Insight */}
      <div className="card-futuristic bg-white dark:bg-dark-card border-l-4 border-l-neo-purple p-6 group hover:translate-y-[-4px] transition-all duration-300">
        <div className="flex items-start justify-between mb-4">
          <div className="p-2 bg-neo-purple/10 text-neo-purple rounded-lg group-hover:scale-110 transition-transform">
            <CloudSun size={20} />
          </div>
          <span className="text-2xl">{topMood}</span>
        </div>
        <h4 className="text-sm font-bold text-neo-muted dark:text-dark-muted uppercase tracking-widest mb-1">Emotional Analysis</h4>
        <p className="text-neo-text dark:text-dark-text font-medium leading-tight">
          You spend the most when feeling <span className="text-neo-purple font-bold">"{topMood}"</span>.
        </p>
        <p className="text-[10px] text-neo-muted mt-2 uppercase font-bold tracking-tighter italic opacity-60">
          Impact: {currency.symbol}{moodImpact.toFixed(2)} total
        </p>
      </div>

      {/* 🕵️ Hidden Leak Detector */}
      <div className="card-futuristic bg-white dark:bg-dark-card border-l-4 border-l-red-500 p-6 group hover:translate-y-[-4px] transition-all duration-300">
        <div className="flex items-start justify-between mb-4">
          <div className="p-2 bg-red-500/10 text-red-500 rounded-lg group-hover:scale-110 transition-transform">
            <Coffee size={20} />
          </div>
          <div className="flex gap-1 animate-pulse">
            <Zap size={14} className="text-red-500" />
          </div>
        </div>
        <h4 className="text-sm font-bold text-neo-muted dark:text-dark-muted uppercase tracking-widest mb-1">Hidden Leak Detected</h4>
        <p className="text-neo-text dark:text-dark-text font-medium leading-tight">
          Small recurring expenses are draining <span className="text-red-500 font-bold">{currency.symbol}{hiddenLeaks?.total?.toFixed(2)}</span>/mo.
        </p>
        <p className="text-[10px] text-neo-muted mt-2 uppercase font-bold tracking-tighter italic opacity-60">
          "The invisible tax on your coffee"
        </p>
      </div>

      {/* 📊 Behavioral Patterns */}
      <div className="card-futuristic bg-white dark:bg-dark-card border-l-4 border-l-neo-blue p-6 group hover:translate-y-[-4px] transition-all duration-300">
        <div className="flex items-start justify-between mb-4">
          <div className="p-2 bg-neo-blue/10 text-neo-blue rounded-lg group-hover:scale-110 transition-transform">
            <Calendar size={20} />
          </div>
          {isWeekendSpike && <AlertTriangle size={18} className="text-orange-500" />}
        </div>
        <h4 className="text-sm font-bold text-neo-muted dark:text-dark-muted uppercase tracking-widest mb-1">Pattern Recognition</h4>
        <p className="text-neo-text dark:text-dark-text font-medium leading-tight">
          {isWeekendSpike 
            ? "Significant weekend spending spike detected (40%+ of total)." 
            : "Your spending behavior is balanced across the week."}
        </p>
        <p className="text-[10px] text-neo-muted mt-2 uppercase font-bold tracking-tighter italic opacity-60">
          Weekend Activity: {weekendPercent.toFixed(1)}%
        </p>
      </div>

      {/* 🔮 Lifestyle Simulator */}
      <div className="card-futuristic bg-white dark:bg-dark-card border-l-4 border-l-green-500 p-6 group hover:translate-y-[-4px] transition-all duration-300">
        <div className="flex items-start justify-between mb-4">
          <div className="p-2 bg-green-500/10 text-green-500 rounded-lg group-hover:scale-110 transition-transform">
            <TrendingUp size={20} />
          </div>
        </div>
        <h4 className="text-sm font-bold text-neo-muted dark:text-dark-muted uppercase tracking-widest mb-1">Future Simulator</h4>
        <p className="text-neo-text dark:text-dark-text font-medium leading-tight">
          Projected 2-Year Savings: <span className="text-green-500 font-bold">{currency.symbol}{simulation?.twoYearSaving?.toFixed(0)}</span>
        </p>
        <p className="text-[10px] text-neo-muted mt-2 uppercase font-bold tracking-tighter italic opacity-60">
          Based on {currency.symbol}{simulation?.monthlySaving?.toFixed(0)} monthly surplus
        </p>
      </div>
    </div>
  );
};

export default FuturisticInsights;
