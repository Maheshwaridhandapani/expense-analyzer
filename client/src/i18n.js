import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';

// Import translations (we'll start with English and Spanish as samples)
const resources = {
  en: {
    translation: {
      "nav": {
        "dashboard": "Dashboard",
        "transactions": "Transactions",
        "insights": "Insights",
        "upload_document": "Upload Document",
        "logout": "Sign Out",
        "dark_mode": "Dark Mode",
        "light_mode": "Light Mode"
      },
      "ai": {
          "title": "Vault AI Advisor",
          "refresh": "Refresh Insights",
          "loading": "Analyzing your spending...",
          "empty": "No data yet. Keep tracking to get AI insights!",
          "spend_more_than_budget": "⚠️ You've spent more than your monthly budget. We suggest reducing your allowance.",
          "near_budget": "⚡ You have used {{percent}}% of your budget. Be careful!",
          "on_track": "✅ Great job! You are well within your budget this month.",
          "top_category": "💸 You spent the most on '{{category}}' ({{amount}}). Consider cutting back here.",
          "saving_tip": "💡 Tip: Reducing '{{category}}' by 10% could save you {{amount}} per month."
      },
      "dashboard": {
          "welcome": "Welcome back",
          "total_balance": "Total Balance",
          "monthly_budget": "Monthly Budget",
          "recent_transactions": "Recent Transactions"
      }
    }
  },
  es: {
    translation: {
      "nav": {
        "dashboard": "Tablero",
        "transactions": "Transacciones",
        "insights": "Perspectivas",
        "upload_document": "Cargar Documento",
        "logout": "Cerrar Sesión",
        "dark_mode": "Modo Oscuro",
        "light_mode": "Modo Claro"
      },
      "ai": {
        "title": "Asesor de IA de Vault",
        "refresh": "Actualizar Perspectivas",
        "loading": "Analizando sus gastos...",
        "empty": "Aún no hay datos. ¡Siga rastreando para obtener ideas de IA!",
        "spend_more_than_budget": "⚠️ Ha gastado más de su presupuesto mensual. Sugerimos reducir su asignación.",
        "near_budget": "⚡ Ha utilizado el {{percent}}% de su presupuesto. ¡Tenga cuidado!",
        "on_track": "✅ ¡Buen trabajo! Está dentro de su presupuesto este mes.",
        "top_category": "💸 Gastó más en '{{category}}' ({{amount}}). Considere recortar aquí.",
        "saving_tip": "💡 Consejo: Reducir '{{category}}' en un 10% podría ahorrarle {{amount}} al mes."
      },
      "dashboard": {
        "welcome": "Bienvenido de nuevo",
        "total_balance": "Balance Total",
        "monthly_budget": "Presupuesto Mensual",
        "recent_transactions": "Transacciones Recientes"
      }
    }
  }
};

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources,
    fallbackLng: 'en',
    interpolation: {
      escapeValue: false, // react already safes from xss
    },
    detection: {
        order: ['localStorage', 'navigator'],
        caches: ['localStorage']
    }
  });

export default i18n;
