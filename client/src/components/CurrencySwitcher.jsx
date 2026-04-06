import { useState, useRef, useEffect } from 'react';
import { useCurrency } from '../context/CurrencyContext';
import { ChevronDown, Check, Coins } from 'lucide-react';

const CurrencySwitcher = () => {
  const { currency, setCurrency, currencies } = useCurrency();
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <div className="relative w-full mb-2" ref={dropdownRef}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center justify-between px-4 py-3 text-neo-muted hover:bg-neo-bg dark:text-dark-muted dark:hover:bg-dark-bg/50 rounded-xl transition-all border border-transparent hover:border-neo-border dark:hover:border-dark-border group"
      >
        <div className="flex items-center gap-3">
          <div className="p-1 px-2 bg-neo-blue/10 text-neo-blue rounded-md font-black text-xs">
            {currency.symbol}
          </div>
          <span className="font-medium text-sm">{currency.code}</span>
        </div>
        <ChevronDown size={16} className={`transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`} />
      </button>

      {isOpen && (
        <div className="absolute bottom-full left-0 w-full mb-2 bg-white dark:bg-dark-card border border-neo-border dark:border-dark-border rounded-xl shadow-xl overflow-hidden z-[60] animate-in fade-in slide-in-from-bottom-2 duration-200">
          <div className="max-h-60 overflow-y-auto custom-scrollbar p-1">
            {currencies.map((curr) => (
              <button
                key={curr.code}
                onClick={() => {
                  setCurrency(curr.code);
                  setIsOpen(false);
                }}
                className={`w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-sm transition-colors hover:bg-neo-bg dark:hover:bg-dark-bg/50 ${
                  currency.code === curr.code ? 'text-neo-blue bg-neo-tint/50 dark:bg-neo-blue/5' : 'text-neo-muted dark:text-dark-muted'
                }`}
              >
                <div className="flex items-center gap-3">
                  <span className="font-black text-neo-blue opacity-80 w-4 text-center">{curr.symbol}</span>
                  <div className="flex flex-col items-start">
                    <span className="font-bold text-[11px]">{curr.code}</span>
                    <span className="text-[10px] opacity-60 uppercase tracking-tighter">{curr.name}</span>
                  </div>
                </div>
                {currency.code === curr.code && <Check size={14} className="text-neo-blue" />}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default CurrencySwitcher;
