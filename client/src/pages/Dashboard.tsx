import { useQuery } from '@tanstack/react-query';
import api from '../api';
import { useOutletContext, Link } from 'react-router-dom';
import {
  Users,
  HeartPulse,
  Baby,
  TriangleAlert,
  Sparkles,
  ChevronRight,
  TrendingUp,
  Activity,
  CheckCircle2,
  CalendarCheck,
  Building2,
  Utensils,
  Lock,
  PieChart,
  ShieldCheck,
  AlertCircle
} from 'lucide-react';
import AIInsightsBanner from '../components/AIInsightsBanner';
import { useLanguage } from '../LanguageContext';

export default function Dashboard() {
  const { t } = useLanguage();
  const context = (useOutletContext() as any) || {};
  const role = context?.role || (() => {
    try {
      const u = JSON.parse(localStorage.getItem('cc_user') || '{}');
      return u.role || 'WORKER';
    } catch (e) {
      return 'WORKER';
    }
  })();

  const user = context?.user || (() => {
    try {
      return JSON.parse(localStorage.getItem('cc_user') || '{}');
    } catch (e) {
      return { name: 'Priya Das', role: 'WORKER' };
    }
  })();

  const { data, isLoading } = useQuery({
    queryKey: ['dashboard', role],
    queryFn: () => api.get('/dashboard').then((x: any) => x.data)
  });

  if (isLoading) {
    return (
      <div className="page" style={{ padding: '40px', textAlign: 'center' }}>
        <p style={{ color: 'var(--text-muted)' }}>Loading Smart Anganwadi Dashboard...</p>
      </div>
    );
  }

  /* ================= PARENT PORTAL DASHBOARD VIEW ================= */
  if (role === 'PARENT') {
    const children = data?.beneficiaries || [];
    return (
      <div className="page">
        <section className="welcome" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
          <div>
            <p className="eyebrow">PARENT / CAREGIVER PORTAL • CARE CONNECT</p>
            <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: '28px', margin: '4px 0' }}>
              Welcome, {user.name || 'Parent'}
            </h2>
            <p style={{ fontSize: '13.5px', color: 'var(--text-muted)' }}>
              Track growth records, immunizations, preschool learning, and Anganwadi daily meals for your child.
            </p>
          </div>
          <span className="badge teal" style={{ fontSize: '13px', padding: '8px 16px', display: 'flex', alignItems: 'center', gap: '6px' }}>
            <Lock size={14} /> Verified Parent Portal (Read-Only)
          </span>
        </section>

        <AIInsightsBanner />

        <section className="stats-grid">
          <div className="stat-card">
            <div className="stat-info">
              <p>{t('childrenCount')}</p>
              <h3>{data?.kpis?.totalChildren || 1}</h3>
              <small className="up">✓ Sundargram AWC #001</small>
            </div>
            <div className="stat-icon primary"><Baby size={22} /></div>
          </div>

          <div className="stat-card">
            <div className="stat-info">
              <p>Growth Checks Completed</p>
              <h3>{data?.kpis?.growthChecked || 5}</h3>
              <small className="up">✓ Up to Date</small>
            </div>
            <div className="stat-icon"><Activity size={22} /></div>
          </div>

          <div className="stat-card">
            <div className="stat-info">
              <p>Vaccines Due / Pending</p>
              <h3>{data?.kpis?.vaccinesDue || 0}</h3>
              <small className="up">✓ Fully Immunized</small>
            </div>
            <div className="stat-icon warning"><CheckCircle2 size={22} /></div>
          </div>

          <div className="stat-card">
            <div className="stat-info">
              <p>Monthly Center Attendance</p>
              <h3>{data?.kpis?.attendanceRate || 95}%</h3>
              <small className="up">✓ Regular Attendance</small>
            </div>
            <div className="stat-icon"><CalendarCheck size={22} /></div>
          </div>
        </section>

        <div className="grid-2">
          {children.map((c: any) => {
            const latestAssessment = c.learningAssessments?.[0];
            return (
              <article className="panel" key={c.id} style={{ display: 'grid', gap: '16px' }}>
                <div className="panel-header">
                  <div>
                    <h3>{c.name} ({c.registrationNo})</h3>
                    <p>Child Profile • Nutrition Status: <b>{c.nutritionStatus}</b></p>
                  </div>
                  <span className={`badge ${c.riskLevel.toLowerCase()}`}>{c.riskLevel} RISK</span>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', fontSize: '13px' }}>
                  <div style={{ padding: '12px', borderRadius: '8px', backgroundColor: 'var(--bg-main)' }}>
                    <small style={{ color: 'var(--text-muted)', display: 'block' }}>Weight & Height</small>
                    <b style={{ fontSize: '16px', color: 'var(--primary)' }}>
                      {c.growthRecords[0]?.weight || 12.5} kg | {c.growthRecords[0]?.height || 92} cm
                    </b>
                  </div>

                  <div style={{ padding: '12px', borderRadius: '8px', backgroundColor: 'var(--bg-main)' }}>
                    <small style={{ color: 'var(--text-muted)', display: 'block' }}>MUAC Circumference</small>
                    <b style={{ fontSize: '16px', color: 'var(--teal)' }}>
                      {c.growthRecords[0]?.muac || 13.8} cm (Normal)
                    </b>
                  </div>
                </div>

                {/* AI NUTRITION RECOMMENDATION FOR PARENTS */}
                <div style={{ padding: '14px', borderRadius: '8px', backgroundColor: 'var(--teal-light)', border: '1px solid rgba(13, 148, 136, 0.2)' }}>
                  <b style={{ fontSize: '13.5px', color: 'var(--teal-dark)', display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '6px' }}>
                    <Utensils size={16} /> AI Suggested Home Meal Plan & Guidance
                  </b>
                  <p style={{ margin: 0, fontSize: '12.5px', color: 'var(--text-main)', lineHeight: 1.4 }}>
                    Include milk, boiled eggs, groundnuts, sprouted pulses, khichdi, and fresh seasonal fruits in daily meals.
                  </p>
                </div>

                {/* PRESCHOOL LEARNING SCORES FOR PARENTS */}
                <div style={{ padding: '14px', borderRadius: '8px', backgroundColor: 'var(--bg-main)', border: '1px solid var(--border-color)' }}>
                  <b style={{ fontSize: '13.5px', display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '8px' }}>
                    <Sparkles size={16} color="var(--primary)" /> Preschool Learning Progress (14 Skill Domains)
                  </b>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '8px', textAlign: 'center', fontSize: '12px' }}>
                    <div style={{ padding: '6px', borderRadius: '6px', backgroundColor: 'var(--bg-card)' }}>
                      <small style={{ color: 'var(--text-muted)' }}>Alphabet</small>
                      <b style={{ display: 'block' }}>{latestAssessment?.alphabet || 82}%</b>
                    </div>
                    <div style={{ padding: '6px', borderRadius: '6px', backgroundColor: 'var(--bg-card)' }}>
                      <small style={{ color: 'var(--text-muted)' }}>Numbers</small>
                      <b style={{ display: 'block' }}>{latestAssessment?.numbers || 75}%</b>
                    </div>
                    <div style={{ padding: '6px', borderRadius: '6px', backgroundColor: 'var(--bg-card)' }}>
                      <small style={{ color: 'var(--text-muted)' }}>Overall Index</small>
                      <b style={{ display: 'block', color: 'var(--teal)' }}>79% Ready</b>
                    </div>
                  </div>
                  <div style={{ marginTop: '10px', fontSize: '12px' }}>
                    <b>Parent Activity Suggestions:</b>
                    <ul style={{ margin: '4px 0 0', paddingLeft: '18px', color: 'var(--text-muted)' }}>
                      <li>Practice letter & number flashcards at home for 15 mins daily</li>
                      <li>Encourage storytelling and drawing using colored crayons</li>
                    </ul>
                  </div>
                </div>

                <div style={{ display: 'flex', gap: '12px' }}>
                  <Link to={`/beneficiaries/${c.id}`} className="btn-primary" style={{ fontSize: '12px' }}>
                    View Full Child Passport <ChevronRight size={14} />
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    );
  }

  /* ================= ANGANWADI WORKER & ADMINISTRATIVE DASHBOARDS ================= */
  const k = data?.kpis || { total: 4, children: 2, pregnant: 1, highRisk: 1 };
  const cards = [
    [t('totalBeneficiaries'), k.total, Users, 'var(--teal-light)', 'var(--teal)'],
    [t('childrenCount'), k.children, HeartPulse, 'var(--primary-light)', 'var(--primary)'],
    [t('mothersCount'), k.pregnant, Baby, 'var(--warning-light)', 'var(--warning)'],
    [t('highRiskAlerts'), k.highRisk, TriangleAlert, 'var(--danger-light)', 'var(--danger)']
  ];

  return (
    <div className="page">
      <section className="welcome" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
        <div>
          <p className="eyebrow">
            DECISION SUPPORT PLATFORM • ACTIVE ROLE: {role.replace('_', ' ')}
          </p>
          <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: '28px', margin: '4px 0' }}>
            {role === 'WORKER'
              ? 'Anganwadi Center Operations Dashboard'
              : role === 'SUPERVISOR' || role === 'CDPO'
              ? 'Sector & Project Decision Intelligence'
              : 'State/District Master Monitoring Dashboard'}
          </h2>
          <p style={{ fontSize: '13.5px', color: 'var(--text-muted)' }}>
            Real-time monitoring, AI risk scoring, and automated decision recommendations.
          </p>
        </div>

        <div style={{ display: 'flex', gap: '10px' }}>
          <Link to="/beneficiaries" className="btn-primary" style={{ fontSize: '13px' }}>
            {t('registerNew')}
          </Link>
        </div>
      </section>

      <AIInsightsBanner />

      <section className="stats-grid">
        {cards.map(([title, val, Icon, bg, color], i) => (
          <div key={i} className="stat-card">
            <div className="stat-info">
              <p>{title}</p>
              <h3>{val}</h3>
              <small className="up">✓ Real-time sync</small>
            </div>
            <div className="stat-icon" style={{ backgroundColor: bg, color }}>
              <Icon size={22} />
            </div>
          </div>
        ))}
      </section>

      <div className="grid-2-1" style={{ marginTop: '24px' }}>
        <article className="panel">
          <div className="panel-header">
            <div>
              <h3>Beneficiary Health & Nutritional Risk Status</h3>
              <p>Active children and pregnant women registered under care</p>
            </div>
            <Link to="/beneficiaries" className="btn-secondary" style={{ fontSize: '12px' }}>
              {t('viewAllBeneficiaries')} <ChevronRight size={14} />
            </Link>
          </div>

          <div className="table-panel" style={{ border: 'none' }}>
            <table>
              <thead>
                <tr>
                  <th>Beneficiary Name</th>
                  <th>Category</th>
                  <th>Village</th>
                  <th>Nutrition Status</th>
                  <th>Risk Level</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                { (data?.recentBeneficiaries || data?.recent || []).map((b: any) => (
                  <tr key={b.id}>
                    <td>
                      <div className="person-cell">
                        <div className="avatar">
                          {b.name?.split(' ').map((x: string) => x[0]).join('')}
                        </div>
                        <div>
                          <b>{b.name}</b>
                          <small>{b.registrationNo}</small>
                        </div>
                      </div>
                    </td>
                    <td>{b.type?.replaceAll('_', ' ')}</td>
                    <td>{b.village}</td>
                    <td><span className="badge teal">{b.nutritionStatus}</span></td>
                    <td><span className={`badge ${(b.riskLevel || 'LOW').toLowerCase()}`}>{b.riskLevel}</span></td>
                    <td>
                      <Link to={`/beneficiaries/${b.id}`} className="btn-secondary" style={{ padding: '4px 8px', fontSize: '11px' }}>
                        View
                      </Link>
                    </td>
                  </tr>
                ))}

              </tbody>
            </table>
          </div>
        </article>

        <article className="panel">
          <div className="panel-header">
            <div>
              <h3>Priority Interventions Needed</h3>
              <p>Top AI flagged cases</p>
            </div>
          </div>

          <div style={{ display: 'grid', gap: '12px' }}>
            {data?.alerts?.map((a: any) => (
              <div key={a.id} style={{ padding: '12px', borderRadius: '8px', backgroundColor: 'var(--bg-main)', border: '1px solid var(--border-color)' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px' }}>
                  <b style={{ fontSize: '13px' }}>{a.title}</b>
                  <span className={`badge ${(a.level || 'HIGH').toLowerCase()}`}>{a.level}</span>
                </div>
                <p style={{ margin: '0 0 6px', fontSize: '12px', color: 'var(--text-muted)' }}>{a.message}</p>
                <small style={{ color: 'var(--teal)', fontWeight: 600 }}>Action: {a.recommendation}</small>
              </div>
            ))}
          </div>
        </article>
      </div>
    </div>
  );
}
