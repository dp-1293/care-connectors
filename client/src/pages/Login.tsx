import { useState } from 'react';
import api from '../api';
import { ArrowRight, Lock, Mail, Globe } from 'lucide-react';
import { useLanguage } from '../LanguageContext';
import { LanguageCode } from '../i18n';

export default function Login() {
  const { language, setLanguage, t, languages } = useLanguage();

  const [email, setEmail] = useState('worker@careconnect.in');
  const [password, setPassword] = useState('CareConnect@123');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    setError('');
    try {
      const { data } = await api.post('/auth/login', { email, password });
      localStorage.setItem('cc_token', data.accessToken);
      localStorage.setItem('cc_user', JSON.stringify(data.user));
      window.dispatchEvent(new Event('cc_auth_change'));
      window.location.href = '/dashboard';
    } catch {
      setError('Invalid email or password. Please try again.');
      setBusy(false);
    }
  }

  const setDemoUser = (demoEmail: string) => {
    setEmail(demoEmail);
    setPassword('CareConnect@123');
  };

  return (
    <div className="login-wrapper">
      <div className="login-container">
        {/* Left Side Hero Banner */}
        <div className="login-hero">
          <div className="hero-top">
            <div className="hero-brand">
              <img src="/logo.png" alt="Care Connect Logo" className="brand-logo-img" style={{ width: '48px', height: '48px' }} />
              <div>

                <h2>Care <span>Connect</span></h2>
                <small>{t('appSubHeader')}</small>
              </div>
            </div>
          </div>

          <div className="hero-body">
            <span className="eyebrow-tag">{t('smartPlatform')}</span>
            <h1>"Care That Connects, Health That Empowers"</h1>
            <p>
              An intelligent monitoring and decision support system actively assisting Anganwadi Workers, Supervisors, CDPOs, and Parents.
            </p>

            <div className="sdg-grid">
              <div className="sdg-card">
                <span className="sdg-num">SDG 4</span>
                <b>Quality Education</b>
              </div>
            </div>
          </div>

          <div className="hero-footer">
            <p>© 2026 Care Connect • Integrated Child Development Services (ICDS)</p>
          </div>
        </div>

        {/* Right Side Form Card */}
        <div className="login-form-container">
          <form className="login-card" onSubmit={submit}>
            {/* COMPACT & SIMPLE LANGUAGE SELECTOR IN FORM HEADER */}
            <div className="form-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '12px', marginBottom: '24px' }}>
              <div>
                <h2 style={{ margin: 0, fontSize: '22px' }}>{t('welcomeBack')}</h2>
                <p style={{ margin: '4px 0 0', fontSize: '13px', color: 'var(--text-muted)' }}>{t('signInText')}</p>
              </div>

              {/* Minimal Language Pill Switcher */}
              <div
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '6px',
                  padding: '5px 10px',
                  backgroundColor: 'var(--bg-main)',
                  border: '1px solid var(--border-color)',
                  borderRadius: '20px',
                  fontSize: '12px'
                }}
                title="Select App Language"
              >
                <Globe size={14} color="var(--teal)" />
                <select
                  value={language}
                  onChange={e => setLanguage(e.target.value as LanguageCode)}
                  style={{
                    border: 'none',
                    background: 'transparent',
                    fontSize: '12px',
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
            </div>

            {error && <div className="error-alert">{error}</div>}

            <div className="form-group">
              <label>{t('emailLabel')}</label>
              <div className="input-with-icon">
                <Mail size={18} className="input-icon" />
                <input
                  type="email"
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  placeholder="Enter email address"
                  required
                />
              </div>
            </div>

            <div className="form-group">
              <label>{t('passwordLabel')}</label>
              <div className="input-with-icon">
                <Lock size={18} className="input-icon" />
                <input
                  type="password"
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                  placeholder="Enter password"
                  required
                />
              </div>
            </div>

            <button type="submit" className="submit-btn" disabled={busy}>
              {busy ? 'Signing in...' : t('signInBtn')} <ArrowRight size={18} />
            </button>

            {/* Quick Demo Credentials Switcher */}
            <div className="demo-credentials-box">
              <p className="demo-title">⚡ {t('quickDemoAccounts')}</p>
              <div className="demo-buttons">
                <button type="button" onClick={() => setDemoUser('worker@careconnect.in')} className={email === 'worker@careconnect.in' ? 'active' : ''}>
                  👩‍⚕️ Worker
                </button>
                <button type="button" onClick={() => setDemoUser('supervisor@careconnect.in')} className={email === 'supervisor@careconnect.in' ? 'active' : ''}>
                  📋 Supervisor
                </button>
                <button type="button" onClick={() => setDemoUser('cdpo@careconnect.in')} className={email === 'cdpo@careconnect.in' ? 'active' : ''}>
                  💼 CDPO
                </button>
                <button type="button" onClick={() => setDemoUser('icds@careconnect.in')} className={email === 'icds@careconnect.in' ? 'active' : ''}>
                  🏛️ ICDS Official
                </button>
                <button type="button" onClick={() => setDemoUser('health@careconnect.in')} className={email === 'health@careconnect.in' ? 'active' : ''}>
                  🏥 ANM / ASHA
                </button>
                <button type="button" onClick={() => setDemoUser('parent@careconnect.in')} className={email === 'parent@careconnect.in' ? 'active' : ''}>
                  👪 Parent
                </button>
                <button type="button" onClick={() => setDemoUser('admin@careconnect.in')} className={email === 'admin@careconnect.in' ? 'active' : ''}>
                  ⚙️ Super Admin
                </button>
              </div>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
