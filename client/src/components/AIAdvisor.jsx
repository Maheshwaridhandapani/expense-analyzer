import { useState, useEffect } from 'react';
import axios from 'axios';
import { useTranslation } from 'react-i18next';
import { Sparkles, RefreshCw, AlertCircle, TrendingDown, CheckCircle2, Lightbulb } from 'lucide-react';

const AIAdvisor = () => {
  const { t } = useTranslation();
  const [advice, setAdvice] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchAdvice = async () => {
    setLoading(true);
    try {
      const token = localStorage.getItem('token');
      const res = await axios.get(`${import.meta.env.VITE_API_BASE_URL}/advice`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setAdvice(res.data.advice);
      setError(null);
    } catch (err) {
      console.error('Error fetching AI advice:', err);
      setError('Could not load AI advice');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAdvice();
  }, []);

  const getIcon = (type) => {
    switch (type) {
      case 'danger': return <AlertCircle className="text-red-500" size={20} />;
      case 'warning': return <AlertCircle className="text-orange-500" size={20} />;
      case 'success': return <CheckCircle2 className="text-green-500" size={20} />;
      case 'tip': return <Lightbulb className="text-yellow-500" size={20} />;
      default: return <TrendingDown className="text-neo-blue" size={20} />;
    }
  };

  return (
    <div className="card-glass p-8 h-full flex flex-col shadow-xl shadow-neo-blue/5 border border-white/20">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-2">
          <div className="p-2 bg-neo-tint dark:bg-neo-blue/10 rounded-lg">
            <Sparkles className="text-neo-blue" size={20} />
          </div>
          <h2 className="text-lg font-bold text-neo-text dark:text-dark-text">{t('ai.title')}</h2>
        </div>
        <button 
          onClick={fetchAdvice}
          disabled={loading}
          className="p-2 text-neo-muted hover:text-neo-blue transition-colors disabled:opacity-50"
          title={t('ai.refresh')}
        >
          <RefreshCw size={18} className={loading ? 'animate-spin' : ''} />
        </button>
      </div>

      <div className="flex-1 space-y-4">
        {loading ? (
          <div className="flex flex-col items-center justify-center py-8 text-neo-muted">
            <RefreshCw size={32} className="animate-spin mb-3 opacity-20" />
            <p className="text-sm">{t('ai.loading')}</p>
          </div>
        ) : error ? (
          <p className="text-sm text-red-500 text-center py-4">{error}</p>
        ) : advice.length > 0 ? (
          advice.map((item, index) => (
            <div 
              key={index} 
              className="flex gap-4 p-4 rounded-xl bg-neo-bg dark:bg-dark-bg/50 border border-neo-border dark:border-dark-border transition-all hover:shadow-md"
            >
              <div className="mt-0.5 shrink-0">
                {getIcon(item.type)}
              </div>
              <div className="space-y-1">
                <p className="text-sm text-neo-text dark:text-dark-text leading-relaxed font-medium">
                  {t(item.key, item.params)}
                </p>
              </div>
            </div>
          ))
        ) : (
          <p className="text-sm text-neo-muted text-center py-8">{t('ai.empty')}</p>
        )}
      </div>
    </div>
  );
};

export default AIAdvisor;
