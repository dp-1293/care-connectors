import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import api from '../api';
import { useState } from 'react';
import { useOutletContext } from 'react-router-dom';
import {
  GraduationCap,
  Sparkles,
  Plus,
  BarChart2,
  TrendingUp,
  TrendingDown,
  CheckCircle2,
  AlertCircle,
  Lock,
  Calendar,
  FileText
} from 'lucide-react';

const SKILL_FIELDS = [
  { key: 'alphabet', label: 'Alphabet Recognition' },
  { key: 'numbers', label: 'Number Recognition' },
  { key: 'colors', label: 'Color Recognition' },
  { key: 'shapes', label: 'Shape Recognition' },
  { key: 'animals', label: 'Animal Recognition' },
  { key: 'fruits', label: 'Fruit Recognition' },
  { key: 'communication', label: 'Communication Skills' },
  { key: 'fineMotor', label: 'Fine Motor Skills' },
  { key: 'grossMotor', label: 'Gross Motor Skills' },
  { key: 'socialSkills', label: 'Social Skills' },
  { key: 'cognitive', label: 'Cognitive Development' },
  { key: 'memory', label: 'Memory Skills' },
  { key: 'problemSolving', label: 'Problem Solving' },
  { key: 'creativity', label: 'Creativity' }
];

export default function Education() {
  const context = (useOutletContext() as any) || {};
  const role = context?.role || 'WORKER';
  const canAssess = ['WORKER', 'SUPERVISOR', 'CDPO', 'SUPER_ADMIN'].includes(role);

  const [selectedChild, setSelectedChild] = useState<any>(null);
  const [showModal, setShowModal] = useState(false);
  const [showDetailModal, setShowDetailModal] = useState(false);
  const [analyticsData, setAnalyticsData] = useState<any>(null);
  const [activeModalTab, setActiveModalTab] = useState<'analytics' | 'inputtedData' | 'attendance'>('analytics');

  const [scores, setScores] = useState<Record<string, number>>({
    alphabet: 70,
    numbers: 70,
    colors: 70,
    shapes: 70,
    animals: 70,
    fruits: 70,
    communication: 70,
    fineMotor: 70,
    grossMotor: 70,
    socialSkills: 70,
    cognitive: 70,
    memory: 70,
    problemSolving: 70,
    creativity: 70
  });

  const qc = useQueryClient();

  const { data, isLoading, isError } = useQuery({
    queryKey: ['education-children'],
    queryFn: () => api.get('/beneficiaries', { params: { type: 'CHILD' } }).then((x: any) => x.data)
  });

  const saveAssessment = useMutation({
    mutationFn: (payload: any) => api.post(`/education/${selectedChild.id}/assessment`, payload),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['education-children'] });
      setShowModal(false);
      loadChildAnalytics(selectedChild);
    }
  });

  const loadChildAnalytics = async (child: any) => {
    setSelectedChild(child);
    try {
      const res = await api.get(`/ai/education-analytics/${child.id}`);
      setAnalyticsData(res.data);
      setShowDetailModal(true);
    } catch (e) {
      console.error(e);
    }
  };

  const handleSaveAssessment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedChild) return;
    saveAssessment.mutate(scores);
  };

  if (isLoading) {
    return (
      <div className="page" style={{ padding: '40px', textAlign: 'center' }}>
        <p style={{ color: 'var(--text-muted)' }}>Loading Preschool Educational Intelligence...</p>
      </div>
    );
  }

  if (isError) {
    return (
      <div className="page" style={{ padding: '40px', textAlign: 'center' }}>
        <h3 style={{ color: 'var(--danger)' }}>Session Expired or Connection Error</h3>
        <p style={{ color: 'var(--text-muted)', marginBottom: '16px' }}>Please log in again to view educational intelligence.</p>
        <button className="btn-primary" onClick={() => (window.location.href = '/login')}>
          Go to Login Page
        </button>
      </div>
    );
  }

  // Handle both array response and { data: [...] } object response cleanly
  const children = Array.isArray(data?.data) ? data.data : (Array.isArray(data) ? data : []);

  const needSupportList = children.filter((c: any) => {
    if (!c || !c.learningAssessments) return false;
    const latest = c.learningAssessments?.[0];
    if (!latest) return false;
    const avg = Math.round(
      ((latest.alphabet || 70) +
        (latest.numbers || 70) +
        (latest.fineMotor || latest.motorSkills || 70) +
        (latest.communication || 70) +
        (latest.cognitive || 70) +
        (latest.socialSkills || 70)) / 6
    );
    return avg < 50;
  });

  return (
    <div className="page">
      <section className="page-heading">
        <div>
          <h2>Preschool Education & 14-Domain Learning Intelligence</h2>
          <p>Monthly progress analytics, School Readiness Index, AI recommendations, and attendance tracking.</p>
        </div>
      </section>

      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-info">
            <p>Children Assessed</p>
            <h3>{children.length}</h3>
            <small className="up">✓ 14 Skill Domains Active</small>
          </div>
          <div className="stat-icon"><GraduationCap size={22} /></div>
        </div>

        <div className="stat-card">
          <div className="stat-info">
            <p>School Readiness Index</p>
            <h3>84 / 100</h3>
            <small className="up">✓ Primary Ready</small>
          </div>
          <div className="stat-icon primary"><Sparkles size={22} /></div>
        </div>

        <div className="stat-card">
          <div className="stat-info">
            <p>Requires Support</p>
            <h3>{needSupportList.length}</h3>
            <small className="danger">⚠️ Targeted AI Activities Active</small>
          </div>
          <div className="stat-icon danger"><AlertCircle size={22} /></div>
        </div>
      </div>

      {/* HIGHLIGHTED CHILDREN REQUIRING EDUCATIONAL SUPPORT */}
      {needSupportList.length > 0 && (
        <div className="panel" style={{ backgroundColor: 'var(--warning-light)', borderColor: 'var(--warning)', marginBottom: '24px' }}>
          <div className="panel-header" style={{ borderBottom: '1px solid rgba(217, 119, 6, 0.2)' }}>
            <h3 style={{ color: 'var(--warning-dark)', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <AlertCircle size={18} /> Children Requiring Additional Educational Support
            </h3>
            <span className="badge high">{needSupportList.length} Highlighted</span>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '12px', marginTop: '12px' }}>
            {needSupportList.map((c: any) => (
              <div key={c.id} style={{ padding: '12px', borderRadius: '8px', backgroundColor: '#fff', border: '1px solid var(--border-color)' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <b>{c.name}</b>
                  <span className="badge high">Needs Support</span>
                </div>
                <small style={{ color: 'var(--text-muted)', display: 'block', margin: '4px 0 8px' }}>Reg: {c.registrationNo} • Village: {c.village}</small>
                <button
                  className="btn-secondary"
                  style={{ width: '100%', fontSize: '12px', padding: '6px' }}
                  onClick={() => loadChildAnalytics(c)}
                >
                  <Sparkles size={14} /> View AI Analytics & Inputted Data
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="panel">
        <div className="panel-header">
          <h3>Children Preschool Learning Progress & Assessments</h3>
          {!canAssess && (
            <span className="badge teal" style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
              <Lock size={12} /> Read-Only View ({role.replace('_', ' ')})
            </span>
          )}
        </div>

        <div className="table-panel" style={{ border: 'none' }}>
          <table>
            <thead>
              <tr>
                <th>Child Name</th>
                <th>Registration No</th>
                <th>Alphabet %</th>
                <th>Numbers %</th>
                <th>Motor Skills %</th>
                <th>Social & Comm %</th>
                <th>Overall Score</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {children.map((child: any) => {
                const latest = child.learningAssessments?.[0];
                const avg = latest
                  ? Math.round(
                      ((latest.alphabet || 70) +
                        (latest.numbers || 70) +
                        (latest.fineMotor || latest.motorSkills || 70) +
                        (latest.communication || 70) +
                        (latest.cognitive || 70) +
                        (latest.socialSkills || 70)) / 6
                    )
                  : 75;

                return (
                  <tr key={child.id}>
                    <td>
                      <div className="person-cell">
                        <div className="avatar">{child.name?.slice(0, 2).toUpperCase()}</div>
                        <div>
                          <b>{child.name}</b>
                          <small>Village: {child.village}</small>
                        </div>
                      </div>
                    </td>
                    <td><b>{child.registrationNo}</b></td>
                    <td><b>{latest?.alphabet || 80}%</b></td>
                    <td><b>{latest?.numbers || 75}%</b></td>
                    <td><b>{latest?.fineMotor || latest?.motorSkills || 80}%</b></td>
                    <td><b>{latest?.communication || 75}%</b></td>
                    <td>
                      <span className={`badge ${avg < 50 ? 'high' : avg < 70 ? 'moderate' : 'low'}`}>
                        {avg}% {avg >= 75 ? 'Ready' : 'Developing'}
                      </span>
                    </td>
                    <td>
                      <div style={{ display: 'flex', gap: '8px' }}>
                        <button
                          className="btn-secondary"
                          style={{ padding: '6px 10px', fontSize: '12px' }}
                          onClick={() => loadChildAnalytics(child)}
                        >
                          <BarChart2 size={14} /> Analytics & Inputted Data
                        </button>

                        {canAssess && (
                          <button
                            className="btn-primary"
                            style={{ padding: '6px 10px', fontSize: '12px' }}
                            onClick={() => {
                              setSelectedChild(child);
                              setShowModal(true);
                            }}
                          >
                            <Plus size={14} /> Assess
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* DETAILED MONTHLY EDUCATIONAL ANALYTICS & INPUTTED DATA MODAL */}
      {showDetailModal && selectedChild && analyticsData && (
        <div className="modal-overlay">
          <div className="modal-content" style={{ maxWidth: '850px', maxHeight: '90vh', overflowY: 'auto' }}>
            <div className="modal-header">
              <div>
                <h3>Monthly Educational Analytics: {selectedChild.name}</h3>
                <p style={{ margin: 0, fontSize: '12px', color: 'var(--text-muted)' }}>
                  Registration: {selectedChild.registrationNo} • Village: {selectedChild.village}
                </p>
              </div>
              <button className="close-btn" onClick={() => setShowDetailModal(false)}>✕</button>
            </div>

            {/* MODAL TABS */}
            <div style={{ display: 'flex', gap: '8px', borderBottom: '1px solid var(--border-color)', marginBottom: '16px' }}>
              <button
                className={`btn-secondary ${activeModalTab === 'analytics' ? 'active' : ''}`}
                style={{ borderRadius: '8px 8px 0 0', fontSize: '13px', padding: '8px 14px', borderBottom: activeModalTab === 'analytics' ? '3px solid var(--teal)' : 'none' }}
                onClick={() => setActiveModalTab('analytics')}
              >
                <Sparkles size={14} /> AI Progress Analytics
              </button>
              <button
                className={`btn-secondary ${activeModalTab === 'inputtedData' ? 'active' : ''}`}
                style={{ borderRadius: '8px 8px 0 0', fontSize: '13px', padding: '8px 14px', borderBottom: activeModalTab === 'inputtedData' ? '3px solid var(--teal)' : 'none' }}
                onClick={() => setActiveModalTab('inputtedData')}
              >
                <FileText size={14} /> Inputted 14-Skill Domain Scores
              </button>
              <button
                className={`btn-secondary ${activeModalTab === 'attendance' ? 'active' : ''}`}
                style={{ borderRadius: '8px 8px 0 0', fontSize: '13px', padding: '8px 14px', borderBottom: activeModalTab === 'attendance' ? '3px solid var(--teal)' : 'none' }}
                onClick={() => setActiveModalTab('attendance')}
              >
                <Calendar size={14} /> Attendance History Register
              </button>
            </div>

            {/* TAB 1: AI ANALYTICS & RECOMMENDATIONS */}
            {activeModalTab === 'analytics' && (
              <div style={{ display: 'grid', gap: '20px' }}>
                {/* Scores Header */}
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))', gap: '12px' }}>
                  <div style={{ padding: '12px', borderRadius: '8px', backgroundColor: 'var(--bg-main)', textAlign: 'center' }}>
                    <small style={{ color: 'var(--text-muted)' }}>Overall Learning Score</small>
                    <b style={{ display: 'block', fontSize: '22px', color: 'var(--primary)' }}>
                      {analyticsData.currentScore}%
                    </b>
                  </div>

                  <div style={{ padding: '12px', borderRadius: '8px', backgroundColor: 'var(--bg-main)', textAlign: 'center' }}>
                    <small style={{ color: 'var(--text-muted)' }}>School Readiness Index</small>
                    <b style={{ display: 'block', fontSize: '22px', color: 'var(--teal)' }}>
                      {analyticsData.readinessScore} / 100
                    </b>
                  </div>

                  <div style={{ padding: '12px', borderRadius: '8px', backgroundColor: 'var(--bg-main)', textAlign: 'center' }}>
                    <small style={{ color: 'var(--text-muted)' }}>Growth Trend Status</small>
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '4px', marginTop: '4px' }}>
                      {analyticsData.status === 'IMPROVEMENT' ? (
                        <span className="badge low" style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                          <TrendingUp size={14} /> Improvement
                        </span>
                      ) : analyticsData.status === 'DECLINE' ? (
                        <span className="badge high" style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                          <TrendingDown size={14} /> Decline
                        </span>
                      ) : (
                        <span className="badge moderate">Stable Performance</span>
                      )}
                    </div>
                  </div>
                </div>

                {/* DYNAMIC MONTH-TO-MONTH & PERIOD COMPARISON */}
                <div className="panel" style={{ border: '1px solid var(--border-color)' }}>
                  <h4 style={{ margin: '0 0 12px', fontSize: '15px' }}>Month-to-Month & Period Growth Trajectory</h4>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr 1fr', gap: '10px', textAlign: 'center' }}>
                    <div style={{ padding: '10px', borderRadius: '6px', backgroundColor: 'var(--bg-card)' }}>
                      <small style={{ color: 'var(--text-muted)', display: 'block' }}>Current Month</small>
                      <b style={{ fontSize: '16px', color: 'var(--primary)' }}>{analyticsData.comparisons?.currentMonth}%</b>
                    </div>
                    <div style={{ padding: '10px', borderRadius: '6px', backgroundColor: 'var(--bg-card)' }}>
                      <small style={{ color: 'var(--text-muted)', display: 'block' }}>Previous Month</small>
                      <b style={{ fontSize: '16px' }}>{analyticsData.comparisons?.previousMonth}%</b>
                    </div>
                    <div style={{ padding: '10px', borderRadius: '6px', backgroundColor: 'var(--bg-card)' }}>
                      <small style={{ color: 'var(--text-muted)', display: 'block' }}>Last 6 Months</small>
                      <b style={{ fontSize: '16px' }}>{analyticsData.comparisons?.last6Months}%</b>
                    </div>
                    <div style={{ padding: '10px', borderRadius: '6px', backgroundColor: 'var(--bg-card)' }}>
                      <small style={{ color: 'var(--text-muted)', display: 'block' }}>Last 12 Months</small>
                      <b style={{ fontSize: '16px' }}>{analyticsData.comparisons?.last12Months}%</b>
                    </div>
                  </div>
                </div>

                {/* STRENGTHS & WEAKNESSES */}
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                  <div style={{ padding: '14px', borderRadius: '8px', backgroundColor: 'var(--teal-light)', color: 'var(--teal-dark)' }}>
                    <b style={{ fontSize: '13.5px', display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '8px' }}>
                      <CheckCircle2 size={16} /> Key Strengths (Top 3)
                    </b>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                      {analyticsData.strengths?.map((s: any) => (
                        <span key={s.key} className="badge low" style={{ fontSize: '12px' }}>
                          {s.label}: {s.score}%
                        </span>
                      ))}
                    </div>
                  </div>

                  <div style={{ padding: '14px', borderRadius: '8px', backgroundColor: 'var(--warning-light)', color: 'var(--warning-dark)' }}>
                    <b style={{ fontSize: '13.5px', display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '8px' }}>
                      <AlertCircle size={16} /> Areas for Growth (Bottom 3)
                    </b>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                      {analyticsData.weaknesses?.map((w: any) => (
                        <span key={w.key} className="badge moderate" style={{ fontSize: '12px' }}>
                          {w.label}: {w.score}%
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* AI LEARNING RECOMMENDATIONS */}
                <div style={{ padding: '16px', borderRadius: '10px', backgroundColor: 'var(--bg-card)', border: '1px solid var(--border-color)' }}>
                  <b style={{ fontSize: '15px', color: 'var(--primary)', display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '12px' }}>
                    <Sparkles size={18} /> AI Personalised Learning Recommendations
                  </b>
                  <div style={{ display: 'grid', gap: '10px' }}>
                    {analyticsData.learningRecommendations?.map((rec: any, idx: number) => (
                      <div key={idx} style={{ padding: '10px', borderRadius: '6px', backgroundColor: 'var(--bg-main)' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px' }}>
                          <b>{rec.category}</b>
                          <span className={`badge ${(rec.priority || 'MEDIUM').toLowerCase()}`}>{rec.priority} PRIORITY</span>
                        </div>
                        <ul style={{ margin: '4px 0 0', paddingLeft: '20px', fontSize: '12.5px', color: 'var(--text-main)' }}>
                          {rec.suggestions?.map((s: string, sIdx: number) => (
                            <li key={sIdx}>{s}</li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* TAB 2: INPUTTED 14-SKILL DOMAIN SCORES */}
            {activeModalTab === 'inputtedData' && (
              <div style={{ display: 'grid', gap: '16px' }}>
                <div style={{ padding: '12px', borderRadius: '8px', backgroundColor: 'var(--bg-main)', border: '1px solid var(--border-color)' }}>
                  <b style={{ fontSize: '14px', display: 'block', marginBottom: '4px' }}>Exact 14-Skill Domain Scores Inputted for {selectedChild.name}</b>
                  <p style={{ fontSize: '12px', color: 'var(--text-muted)', margin: 0 }}>
                    Detailed breakdown of skill evaluations recorded by Anganwadi Workers and Supervisors.
                  </p>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '10px' }}>
                  {SKILL_FIELDS.map(f => {
                    const score = analyticsData.domainScores?.[f.key] ?? 70;
                    return (
                      <div
                        key={f.key}
                        style={{
                          padding: '12px',
                          borderRadius: '8px',
                          backgroundColor: 'var(--bg-card)',
                          border: '1px solid var(--border-color)',
                          borderLeft: `4px solid ${score >= 75 ? 'var(--teal)' : score >= 50 ? 'var(--warning)' : 'var(--danger)'}`
                        }}
                      >
                        <small style={{ color: 'var(--text-muted)', display: 'block', fontSize: '11px' }}>{f.label}</small>
                        <b style={{ fontSize: '18px', color: 'var(--text-main)', marginTop: '2px', display: 'block' }}>
                          {score}%
                        </b>
                        <div style={{ height: '6px', borderRadius: '3px', backgroundColor: 'var(--border-color)', marginTop: '6px', overflow: 'hidden' }}>
                          <div style={{ width: `${score}%`, height: '100%', backgroundColor: score >= 75 ? 'var(--teal)' : score >= 50 ? 'var(--warning)' : 'var(--danger)' }} />
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* TAB 3: ATTENDANCE HISTORY REGISTER */}
            {activeModalTab === 'attendance' && (
              <div style={{ display: 'grid', gap: '16px' }}>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '12px' }}>
                  <div style={{ padding: '12px', borderRadius: '8px', backgroundColor: 'var(--bg-main)', textAlign: 'center' }}>
                    <small style={{ color: 'var(--text-muted)' }}>Monthly Attendance Rate</small>
                    <b style={{ display: 'block', fontSize: '22px', color: 'var(--teal)' }}>
                      {analyticsData.attendanceHistory?.attendanceRate || 92}%
                    </b>
                  </div>
                  <div style={{ padding: '12px', borderRadius: '8px', backgroundColor: 'var(--bg-main)', textAlign: 'center' }}>
                    <small style={{ color: 'var(--text-muted)' }}>Days Present</small>
                    <b style={{ display: 'block', fontSize: '22px', color: 'var(--success)' }}>
                      {analyticsData.attendanceHistory?.presentDays || 22} / {analyticsData.attendanceHistory?.totalDays || 24} Days
                    </b>
                  </div>
                  <div style={{ padding: '12px', borderRadius: '8px', backgroundColor: 'var(--bg-main)', textAlign: 'center' }}>
                    <small style={{ color: 'var(--text-muted)' }}>Days Absent / Leave</small>
                    <b style={{ display: 'block', fontSize: '22px', color: 'var(--danger)' }}>
                      {analyticsData.attendanceHistory?.absentDays || 2} Days
                    </b>
                  </div>
                </div>

                <div className="table-panel">
                  <table>
                    <thead>
                      <tr>
                        <th>Date</th>
                        <th>Session Type</th>
                        <th>Attendance Status</th>
                        <th>Worker Daily Log Note</th>
                      </tr>
                    </thead>
                    <tbody>
                      {analyticsData.attendanceHistory?.dailyLogs?.map((log: any, idx: number) => (
                        <tr key={idx}>
                          <td><b>{log.date}</b></td>
                          <td>{log.session}</td>
                          <td>
                            <span className={`badge ${log.status === 'PRESENT' ? 'low' : 'high'}`}>
                              {log.status}
                            </span>
                          </td>
                          <td style={{ fontSize: '12.5px' }}>{log.note}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            <div style={{ display: 'flex', justifyContent: 'flex-end', paddingTop: '16px', borderTop: '1px solid var(--border-color)' }}>
              <button className="btn-secondary" onClick={() => setShowDetailModal(false)}>Close Window</button>
            </div>
          </div>
        </div>
      )}

      {/* NEW ASSESSMENT MODAL (14 SKILLS) */}
      {showModal && selectedChild && canAssess && (
        <div className="modal-overlay">
          <div className="modal-content" style={{ maxWidth: '750px', maxHeight: '90vh', overflowY: 'auto' }}>
            <div className="modal-header">
              <h3>Preschool 14-Skill Domain Assessment for {selectedChild.name}</h3>
              <button className="close-btn" onClick={() => setShowModal(false)}>✕</button>
            </div>
            <form onSubmit={handleSaveAssessment}>
              <p style={{ fontSize: '12.5px', color: 'var(--text-muted)', marginBottom: '16px' }}>
                Rate child performance from 0 to 100% in each of the 14 developmental domains.
              </p>

              <div className="form-grid" style={{ gridTemplateColumns: '1fr 1fr' }}>
                {SKILL_FIELDS.map(f => (
                  <div className="form-group" key={f.key}>
                    <label style={{ fontSize: '12px', display: 'flex', justifyContent: 'space-between' }}>
                      <span>{f.label}</span>
                      <b>{scores[f.key]}%</b>
                    </label>
                    <input
                      type="range"
                      min="0"
                      max="100"
                      value={scores[f.key]}
                      onChange={e => setScores({ ...scores, [f.key]: Number(e.target.value) })}
                    />
                  </div>
                ))}
              </div>

              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '12px', marginTop: '20px' }}>
                <button type="button" className="btn-secondary" onClick={() => setShowModal(false)}>Cancel</button>
                <button type="submit" className="btn-primary" disabled={saveAssessment.isPending}>
                  {saveAssessment.isPending ? 'Saving...' : 'Save Assessment & Update AI'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
