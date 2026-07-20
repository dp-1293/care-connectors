import { NavLink, Outlet, useNavigate, useLocation } from 'react-router-dom';
import {
  LayoutDashboard,
  Users,
  Package,
  LogOut,
  Bell,
  Menu,
  X,
  Baby,
  GraduationCap,
  ShieldAlert,
  BarChart3,
  MapPin,
  ShieldCheck,
  Moon,
  Sun,
  UserCheck,
  Utensils,
  Globe,
  Languages
} from 'lucide-react';
import { useState, useEffect } from 'react';
import { useLanguage } from '../LanguageContext';
import { LanguageCode } from '../i18n';

interface NavItem {
  to: string;
  translationKey: string;
  defaultLabel: string;
  icon: any;
}

const allLinks: Record<string, NavItem> = {
  dashboard: { to: '/dashboard', translationKey: 'navDashboard', defaultLabel: 'Dashboard', icon: LayoutDashboard },
  beneficiaries: { to: '/beneficiaries', translationKey: 'navBeneficiaries', defaultLabel: 'Beneficiaries', icon: Users },
  pregnancy: { to: '/pregnancy', translationKey: 'navPregnancy', defaultLabel: 'Maternal & ANC', icon: Baby },
  education: { to: '/education', translationKey: 'navEducation', defaultLabel: 'Preschool Education', icon: GraduationCap },
  weeklyNutrition: { to: '/weekly-nutrition', translationKey: 'navWeeklyNutrition', defaultLabel: 'Weekly Nutrition', icon: Utensils },
  riskEngine: { to: '/risk-engine', translationKey: 'navDecisionEngine', defaultLabel: 'Decision Engine', icon: ShieldAlert },
  operations: { to: '/operations', translationKey: 'navOperations', defaultLabel: 'Operations & Attendance', icon: Package },
  analytics: { to: '/analytics', translationKey: 'navAnalytics', defaultLabel: 'Analytics & Reports', icon: BarChart3 },
  maps: { to: '/maps', translationKey: 'navGisMap', defaultLabel: 'GIS Anganwadi Map', icon: MapPin },
  auditLogs: { to: '/audit-logs', translationKey: 'navSettings', defaultLabel: 'Users & Audit Logs', icon: ShieldCheck }
};

// Role-based navigation permission matrix
const roleNavMatrix: Record<string, string[]> = {
  PARENT: ['dashboard', 'beneficiaries', 'education', 'weeklyNutrition'],
  HEALTHCARE_WORKER: ['dashboard', 'beneficiaries', 'pregnancy', 'weeklyNutrition', 'riskEngine', 'maps'],
  WORKER: ['dashboard', 'beneficiaries', 'pregnancy', 'education', 'weeklyNutrition', 'operations', 'maps'],
  SUPERVISOR: ['dashboard', 'beneficiaries', 'pregnancy', 'education', 'weeklyNutrition', 'riskEngine', 'operations', 'analytics', 'maps'],
  CDPO: ['dashboard', 'beneficiaries', 'pregnancy', 'education', 'weeklyNutrition', 'riskEngine', 'operations', 'analytics', 'maps'],
  ICDS_OFFICIAL: ['dashboard', 'beneficiaries', 'pregnancy', 'education', 'weeklyNutrition', 'riskEngine', 'analytics', 'maps'],
  SUPER_ADMIN: ['dashboard', 'beneficiaries', 'pregnancy', 'education', 'weeklyNutrition', 'riskEngine', 'operations', 'analytics', 'maps', 'auditLogs']
};

const roleTitles: Record<string, string> = {
  WORKER: 'Anganwadi Worker',
  SUPERVISOR: 'Anganwadi Supervisor',
  CDPO: 'CDPO Officer',
  ICDS_OFFICIAL: 'ICDS State Official',
  HEALTHCARE_WORKER: 'ANM / ASHA Worker',
  PARENT: 'Parent / Caregiver',
  SUPER_ADMIN: 'System Super Admin'
};

function getUserFromStorage() {
  const userStr = localStorage.getItem('cc_user');
  if (userStr) {
    try {
      return JSON.parse(userStr);
    } catch (e) {}
  }
  return { name: 'Priya Das', role: 'WORKER', email: 'worker@careconnect.in' };
}

export default function Layout() {
  const { language, setLanguage, t, languages, currentLanguageObj } = useLanguage();

  const [open, setOpen] = useState(false);
  const [theme, setTheme] = useState<'light' | 'dark'>('light');
  const [user, setUser] = useState<any>(getUserFromStorage);
  const [showNotifications, setShowNotifications] = useState(false);

  const nav = useNavigate();
  const location = useLocation();

  const syncUser = () => {
    setUser(getUserFromStorage());
  };

  useEffect(() => {
    syncUser();
    window.addEventListener('storage', syncUser);
    window.addEventListener('cc_auth_change', syncUser);
    return () => {
      window.removeEventListener('storage', syncUser);
      window.removeEventListener('cc_auth_change', syncUser);
    };
  }, [location]);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => (prev === 'light' ? 'dark' : 'light'));
  };

  const handleSwitchAccount = () => {
    localStorage.clear();
    window.dispatchEvent(new Event('cc_auth_change'));
    window.location.href = '/login';
  };

  const userRole = user.role || 'WORKER';
  const allowedKeys = roleNavMatrix[userRole] || roleNavMatrix['WORKER'];
  const activeLinks = allowedKeys.map(k => allLinks[k]);

  return (
    <div className="shell">
      <aside className={open ? 'sidebar open' : 'sidebar'}>
        <div className="brand">
          <img src="/logo.png" alt="Care Connect Logo" className="brand-logo-img" />
          <div>

            <h1>Care Connect</h1>
            <small>Smart Anganwadi System</small>
          </div>
          <button className="icon-btn mobile-only" onClick={() => setOpen(false)}>
            <X size={18} />
          </button>
        </div>

        <nav className="nav">
          {activeLinks.map(l => {
            const Icon = l.icon;
            return (
              <NavLink
                key={l.to}
                to={l.to}
                className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}
                onClick={() => setOpen(false)}
              >
                <Icon size={18} />
                <span>{t(l.translationKey, l.defaultLabel)}</span>
              </NavLink>
            );
          })}
        </nav>

        <div className="sidebar-footer">
          <div className="role-tag">
            <UserCheck size={14} />
            <span>{roleTitles[userRole] || userRole}</span>
          </div>

          <button className="theme-toggle-btn" onClick={toggleTheme}>
            {theme === 'light' ? <Moon size={16} /> : <Sun size={16} />}
            <span>{theme === 'light' ? t('darkMode', 'Dark Mode') : t('lightMode', 'Light Mode')}</span>
          </button>

          <button className="switch-account-btn" onClick={handleSwitchAccount}>
            <LogOut size={16} />
            <span>{t('logout', 'Sign Out')}</span>
          </button>
        </div>
      </aside>

      <div className="main">
        <header className="topbar">
          <button className="icon-btn mobile-only" onClick={() => setOpen(true)}>
            <Menu size={20} />
          </button>

          <div style={{ flex: 1 }} />

          <div className="user-menu" style={{ position: 'relative', display: 'flex', alignItems: 'center', gap: '12px' }}>
            {/* TOPBAR MULTI-LANGUAGE SELECTOR DROPDOWN */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px', backgroundColor: 'var(--bg-main)', border: '1px solid var(--border-color)', borderRadius: '8px', padding: '4px 8px' }}>
              <Globe size={16} color="var(--teal)" />
              <select
                value={language}
                onChange={e => setLanguage(e.target.value as LanguageCode)}
                style={{
                  border: 'none',
                  background: 'transparent',
                  fontSize: '12.5px',
                  fontWeight: 600,
                  color: 'var(--text-main)',
                  outline: 'none',
                  cursor: 'pointer'
                }}
              >
                {languages.map(l => (
                  <option key={l.code} value={l.code}>
                    {l.flag} {l.nativeName} ({l.name})
                  </option>
                ))}
              </select>
            </div>

            <button
              className="icon-btn"
              onClick={() => setShowNotifications(!showNotifications)}
              title="Notifications"
            >
              <Bell size={18} />
              <span className="dot" />
            </button>

            {showNotifications && (
              <div
                style={{
                  position: 'absolute',
                  right: 0,
                  top: '40px',
                  width: '300px',
                  backgroundColor: 'var(--bg-card)',
                  border: '1px solid var(--border-color)',
                  borderRadius: 'var(--radius)',
                  boxShadow: 'var(--shadow-md)',
                  padding: '12px',
                  zIndex: 100
                }}
              >
                <b style={{ fontSize: '13px', display: 'block', marginBottom: '8px' }}>Recent Notifications</b>
                <div style={{ fontSize: '12px', display: 'grid', gap: '8px' }}>
                  <div style={{ padding: '6px', borderRadius: '4px', backgroundColor: 'var(--bg-main)' }}>
                    • High Risk Flagged: Mithi Das (Low MUAC)
                  </div>
                  <div style={{ padding: '6px', borderRadius: '4px', backgroundColor: 'var(--bg-main)' }}>
                    • Low Stock Alert: Take Home Ration
                  </div>
                  <div style={{ padding: '6px', borderRadius: '4px', backgroundColor: 'var(--bg-main)' }}>
                    • ANC Follow-up Due: Kavita Saha
                  </div>
                </div>
              </div>
            )}

            <div className="user-profile" onClick={handleSwitchAccount} title="Click to Switch Role / Logout">
              <div className="avatar">{user.name ? user.name.slice(0, 2).toUpperCase() : 'AW'}</div>
              <div>
                <b>{user.name || 'Priya Das'}</b>
                <small>{roleTitles[userRole] || 'Anganwadi Worker'}</small>
              </div>
            </div>
          </div>
        </header>

        <main className="content">
          <Outlet context={{ role: userRole, user, language, t }} />
        </main>
      </div>
    </div>
  );
}
