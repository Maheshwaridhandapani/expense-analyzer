import { Link, useLocation } from "react-router-dom";
import { LayoutDashboard, Receipt, LineChart, ScanLine, LogOut, Moon, Sun } from "lucide-react";
import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import { ThemeContext } from "../context/ThemeContext";
import { useTranslation } from "react-i18next";
import LanguageSwitcher from "./LanguageSwitcher";
import CurrencySwitcher from "./CurrencySwitcher";

const Sidebar = () => {
  const { logout, user } = useContext(AuthContext);
  const { darkMode, toggleTheme } = useContext(ThemeContext);
  const { t } = useTranslation();
  const location = useLocation();

  const links = [
    { name: t('nav.dashboard'), path: "/", icon: <LayoutDashboard size={20} /> },
    { name: t('nav.transactions'), path: "/expenses", icon: <Receipt size={20} /> },
    { name: t('nav.insights'), path: "/analytics", icon: <LineChart size={20} /> },
    { name: t('nav.upload_document'), path: "/ocr", icon: <ScanLine size={20} /> },
  ];

  return (
    <div className="fixed top-0 left-0 w-64 h-full bg-white dark:bg-dark-card border-r border-neo-border dark:border-dark-border flex flex-col transition-colors duration-200 z-50">
      <div className="p-6 pb-2">
        <h1 className="text-2xl font-bold text-gradient mb-1">
          Vault
        </h1>
        <p className="text-sm text-neo-muted dark:text-dark-muted font-medium">
          {t('dashboard.welcome')}, {user?.name || "User"}
        </p>
      </div>

      <nav className="flex-1 px-4 space-y-2 mt-6 overflow-y-auto">
        {links.map((link) => {
          const isActive = location.pathname === link.path;
          return (
            <Link
              key={link.path}
              to={link.path}
              className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 ${
                isActive
                  ? "bg-primary-gradient text-white dark:opacity-100 font-medium shadow-sm shadow-neo-blue/20"
                  : "text-neo-muted hover:bg-neo-bg dark:text-dark-muted dark:hover:bg-dark-bg/50 hover:text-neo-text dark:hover:text-dark-text"
              }`}
            >
              <div className={isActive ? "text-white" : ""}>
                 {link.icon}
              </div>
              {link.name}
            </Link>
          );
        })}
      </nav>

      <div className="p-4 space-y-2 mb-4 border-t border-neo-border dark:border-dark-border">
        <CurrencySwitcher />
        <LanguageSwitcher />

        <button
          onClick={toggleTheme}
          className="w-full flex items-center justify-between px-4 py-3 text-neo-muted hover:bg-neo-bg dark:text-dark-muted dark:hover:bg-dark-bg/50 rounded-xl transition-colors group"
        >
          <span className="flex items-center gap-3 font-medium group-hover:text-neo-text dark:group-hover:text-dark-text transition-colors">
            {darkMode ? <Sun size={20} /> : <Moon size={20} />}
            {darkMode ? t('nav.light_mode') : t('nav.dark_mode')}
          </span>
          <div className={`w-10 h-6 rounded-full p-1 transition-colors ${darkMode ? 'bg-neo-blue' : 'bg-neo-border dark:bg-dark-border'}`}>
            <div className={`w-4 h-4 rounded-full bg-white transition-transform ${darkMode ? 'translate-x-4' : ''}`} />
          </div>
        </button>

        <button
          onClick={logout}
          className="w-full flex items-center gap-3 px-4 py-3 text-red-500 hover:bg-red-50 dark:hover:bg-red-500/10 rounded-xl transition-colors font-medium border border-transparent hover:border-red-100 dark:hover:border-red-500/20"
        >
          <LogOut size={20} />
          {t('nav.logout')}
        </button>
      </div>
    </div>
  );
};
export default Sidebar;
