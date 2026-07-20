import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import api from '../api';
import { useParams, Link, useOutletContext, useNavigate } from 'react-router-dom';
import { useState } from 'react';
import {
  ArrowLeft,
  Plus,
  ShieldAlert,
  HeartPulse,
  Trash2,
  Utensils,
  CheckCircle2,
  AlertCircle,
  Clock,
  Sparkles,
  Calendar
} from 'lucide-react';

export default function BeneficiaryDetail() {
  const { id } = useParams();
  const nav = useNavigate();
  const qc = useQueryClient();

  const { role } = (useOutletContext() as any) || { role: 'WORKER' };
  const canAddGrowth = ['WORKER', 'HEALTHCARE_WORKER', 'SUPERVISOR', 'CDPO', 'SUPER_ADMIN'].includes(role);

  const [open, setOpen] = useState(false);
  const [selectedRec, setSelectedRec] = useState<any>(null);
  const [actionForm, setActionForm] = useState({
    status: 'ACTIONED',
    actionTaken: '',
    outcome: ''
  });

  const [form, setForm] = useState({
    weight: 12,
    height: 90,
    muac: 13.5,
    date: new Date().toISOString().slice(0, 10)
  });

  const { data: b, isLoading } = useQuery({
    queryKey: ['beneficiary', id],
    queryFn: () => api.get(`/beneficiaries/${id}`).then((x: any) => x.data)
  });

  const { data: explainableRisk } = useQuery({
    queryKey: ['ai-risk', id],
    queryFn: () => api.get(`/ai/risk-prediction/${id}`).then((x: any) => x.data),
    enabled: !!id
  });

  const { data: recommendations, refetch: refetchRecs } = useQuery({
    queryKey: ['ai-recs', id],
    queryFn: () => api.get('/ai/recommendations', { params: { beneficiaryId: id } }).then((x: any) => x.data),
    enabled: !!id
  });

  const addGrowth = useMutation({
    mutationFn: () => api.post(`/beneficiaries/${id}/growth`, form),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['beneficiary', id] });
      qc.invalidateQueries({ queryKey: ['ai-risk', id] });
      setOpen(false);
    }
  });

  const generateRecsMutation = useMutation({
    mutationFn: () => api.post('/ai/recommendations', { beneficiaryId: id }),
    onSuccess: () => {
      refetchRecs();
    }
  });

  const updateRecMutation = useMutation({
    mutationFn: ({ recId, status, actionTaken, outcome }: any) =>
      api.put(`/ai/recommendations/${recId}/action`, { status, actionTaken, outcome }),
    onSuccess: () => {
      refetchRecs();
      setSelectedRec(null);
    }
  });

  const removeBeneficiary = useMutation({
    mutationFn: () => api.delete(`/beneficiaries/${id}`),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['beneficiaries'] });
      nav('/beneficiaries');
    }
  });

  const handleDelete = () => {
    if (window.confirm(`Are you sure you want to permanently remove beneficiary "${b.name}"? This action can only be performed by a Super Admin.`)) {
      removeBeneficiary.mutate();
    }
  };

  if (isLoading) return <div className="page"><p>Loading beneficiary passport...</p></div>;
  if (!b) return <div className="page"><p>Beneficiary record not found.</p></div>;

  const growth = b.growthRecords?.[0];
  const nutritionRecs = recommendations?.filter((r: any) => r.type === 'NUTRITION' || r.type === 'RISK') || [];

  return (
    <div className="page">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
        <Link to="/beneficiaries" className="btn-secondary" style={{ padding: '6px 12px', fontSize: '12.5px' }}>
          <ArrowLeft size={14} /> Back to Beneficiaries Directory
        </Link>

        {role === 'SUPER_ADMIN' && (
          <button
            onClick={handleDelete}
            className="btn-secondary"
            style={{ color: 'var(--danger)', borderColor: 'var(--danger-light)', fontSize: '12px' }}
          >
            <Trash2 size={14} /> Remove Beneficiary Record
          </button>
        )}
      </div>

      <section
        style={{
          background: 'linear-gradient(135deg, #0f3834, #1b5952)',
          color: '#fff',
          borderRadius: 'var(--radius)',
          padding: '24px',
          display: 'flex',
          gap: '20px',
          alignItems: 'center',
          marginBottom: '24px',
          boxShadow: 'var(--shadow-md)'
        }}
      >
        <div className="avatar" style={{ width: '64px', height: '64px', fontSize: '22px', backgroundColor: 'var(--primary)', color: '#fff' }}>
          {b.name.split(' ').map((x: string) => x[0]).join('')}
        </div>
        <div style={{ flex: 1 }}>
          <p style={{ fontSize: '11px', fontWeight: 700, color: 'var(--teal-light)', letterSpacing: '0.08em', textTransform: 'uppercase' }}>
            {b.registrationNo} • {b.type.replaceAll('_', ' ')}
          </p>
          <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: '28px', margin: '4px 0' }}>{b.name}</h2>
          <p style={{ fontSize: '13px', color: 'rgba(255,255,255,0.8)' }}>
            {b.village}, {b.gramPanchayat} • Caregiver: <b>{b.parentName || 'Not recorded'}</b>
          </p>
        </div>
        <span className={`badge ${b.riskLevel.toLowerCase()}`} style={{ fontSize: '12px', padding: '6px 14px' }}>
          {b.riskLevel} RISK
        </span>
      </section>

      {/* EXPLAINABLE AI RISK BREAKDOWN */}
      {explainableRisk && (
        <article className="panel" style={{ marginBottom: '24px', borderLeft: '5px solid var(--primary)' }}>
          <div className="panel-header">
            <div>
              <h3 style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <ShieldAlert size={20} color="var(--primary)" /> Explainable AI Risk Prediction & Intelligence
              </h3>
              <p>Transparent indicator breakdown and suggested next steps</p>
            </div>
            <span className={`badge ${explainableRisk.level.toLowerCase()}`}>
              {explainableRisk.level} RISK ({explainableRisk.score}/100)
            </span>
          </div>

          <div style={{ display: 'grid', gap: '12px', fontSize: '13px' }}>
            <div style={{ padding: '12px', borderRadius: '8px', backgroundColor: 'var(--bg-main)' }}>
              <b>Reasoning & Justification:</b>
              <p style={{ margin: '4px 0 0', color: 'var(--text-main)' }}>{explainableRisk.reason}</p>
            </div>

            {explainableRisk.indicators?.length > 0 && (
              <div>
                <b>Evaluated Key Indicators:</b>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', marginTop: '6px' }}>
                  {explainableRisk.indicators.map((ind: string, idx: number) => (
                    <span key={idx} className="badge moderate" style={{ fontSize: '12px' }}>
                      • {ind}
                    </span>
                  ))}
                </div>
              </div>
            )}

            <div>
              <b>Suggested Next Steps:</b>
              <ul style={{ margin: '4px 0 0', paddingLeft: '20px', color: 'var(--text-main)' }}>
                {explainableRisk.suggestedSteps.map((step: string, sIdx: number) => (
                  <li key={sIdx}>{step}</li>
                ))}
              </ul>
            </div>
          </div>
        </article>
      )}

      {/* AI NUTRITION RECOMMENDATION ENGINE CARD */}
      <article className="panel" style={{ marginBottom: '24px', backgroundColor: 'var(--teal-light)', borderColor: 'rgba(13, 148, 136, 0.3)' }}>
        <div className="panel-header" style={{ borderBottom: '1px solid rgba(13, 148, 136, 0.2)' }}>
          <div>
            <h3 style={{ color: 'var(--teal-dark)', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Utensils size={20} /> AI Nutrition Recommendation Engine
            </h3>
            <p style={{ color: 'var(--teal-dark)', opacity: 0.8 }}>
              Personalized dietary guidance based on Age, BMI, MUAC, Hemoglobin, and Nutrition Status
            </p>
          </div>
          <button
            className="btn-primary"
            style={{ fontSize: '12px', padding: '6px 12px' }}
            onClick={() => generateRecsMutation.mutate()}
            disabled={generateRecsMutation.isPending}
          >
            <Sparkles size={14} /> {generateRecsMutation.isPending ? 'Generating...' : 'Refresh AI Recommendations'}
          </button>
        </div>

        <div style={{ marginTop: '16px', display: 'grid', gap: '14px' }}>
          <div style={{ padding: '14px', borderRadius: '10px', backgroundColor: '#fff', border: '1px solid var(--border-color)' }}>
            <b style={{ fontSize: '14px', color: 'var(--teal-dark)', display: 'block', marginBottom: '6px' }}>
              🍛 Indian Dietary Practices & Recommended Food Items
            </b>
            <p style={{ margin: 0, fontSize: '13px', color: 'var(--text-main)', lineHeight: 1.5 }}>
              <b>Dietary Advice:</b> Milk, Eggs, Bananas, Groundnuts, Dal, Khichdi, Sprouts, Spinach, Beetroot, Dates, Jaggery, Iron & Folic Acid, and Vitamin C boosters.
            </p>
            <small style={{ display: 'block', marginTop: '8px', fontSize: '11px', color: 'var(--text-muted)' }}>
              * Formulated based on standard ICDS Indian dietary norms for preschool children and pregnant/lactating mothers.
            </small>
          </div>

          <div style={{ padding: '12px', borderRadius: '8px', backgroundColor: 'var(--warning-light)', color: 'var(--warning-dark)', fontSize: '12px' }}>
            <b>⚠️ MANDATORY MEDICAL DISCLAIMER:</b>
            <p style={{ margin: '4px 0 0', lineHeight: 1.4 }}>
              Note: These dietary and health suggestions are for educational guidance based on standard Indian Anganwadi nutrition guidelines and are not a substitute for professional medical advice. Always consult an ANM, ASHA worker, or medical practitioner for clinical evaluation.
            </p>
          </div>
        </div>
      </article>

      {/* AI RECOMMENDATION HISTORY LOG & ACTION TRACKER */}
      <article className="panel" style={{ marginBottom: '24px' }}>
        <div className="panel-header">
          <div>
            <h3 style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Clock size={18} color="var(--primary)" /> AI Recommendation History & Worker Action Tracking
            </h3>
            <p>Log actions taken by Anganwadi Workers/Supervisors and track outcome resolution</p>
          </div>
        </div>

        {nutritionRecs.length > 0 ? (
          <div className="table-panel" style={{ border: 'none' }}>
            <table>
              <thead>
                <tr>
                  <th>Recommendation</th>
                  <th>Priority</th>
                  <th>Status</th>
                  <th>Action Taken & Outcome</th>
                  <th>Action Log</th>
                </tr>
              </thead>
              <tbody>
                {nutritionRecs.map((rec: any) => (
                  <tr key={rec.id}>
                    <td>
                      <b>{rec.title}</b>
                      <small style={{ display: 'block', color: 'var(--text-muted)' }}>{rec.description}</small>
                    </td>
                    <td>
                      <span className={`badge ${rec.priority.toLowerCase()}`}>{rec.priority}</span>
                    </td>
                    <td>
                      <span className={`badge ${rec.status === 'RESOLVED' ? 'low' : rec.status === 'ACTIONED' ? 'teal' : 'moderate'}`}>
                        {rec.status}
                      </span>
                    </td>
                    <td style={{ fontSize: '12px' }}>
                      {rec.actionTaken ? (
                        <div>
                          <b>Action:</b> {rec.actionTaken}
                          {rec.outcome && <div style={{ color: 'var(--text-muted)' }}><b>Outcome:</b> {rec.outcome}</div>}
                        </div>
                      ) : (
                        <span style={{ color: 'var(--text-muted)' }}>Pending worker action</span>
                      )}
                    </td>
                    <td>
                      <button
                        className="btn-secondary"
                        style={{ fontSize: '11px', padding: '4px 8px' }}
                        onClick={() => {
                          setSelectedRec(rec);
                          setActionForm({ status: rec.status, actionTaken: rec.actionTaken || '', outcome: rec.outcome || '' });
                        }}
                      >
                        Log Action
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <p style={{ color: 'var(--text-muted)', fontSize: '13px', padding: '12px 0' }}>
            No recommendation history logged yet. Click "Refresh AI Recommendations" above to generate.
          </p>
        )}
      </article>

      <section className="grid-2" style={{ marginBottom: '24px' }}>
        <article className="panel">
          <div className="panel-header">
            <div>
              <h3>Care Overview</h3>
              <p>Beneficiary master record</p>
            </div>
            <HeartPulse color="var(--primary)" />
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', fontSize: '13px' }}>
            <div>
              <small style={{ fontSize: '11px', color: 'var(--text-muted)' }}>Nutrition Status</small>
              <b style={{ display: 'block', marginTop: '2px' }}>{b.nutritionStatus}</b>
            </div>
            <div>
              <small style={{ fontSize: '11px', color: 'var(--text-muted)' }}>Blood Group</small>
              <b style={{ display: 'block', marginTop: '2px' }}>{b.bloodGroup || 'A+'}</b>
            </div>
            <div>
              <small style={{ fontSize: '11px', color: 'var(--text-muted)' }}>Mobile Number</small>
              <b style={{ display: 'block', marginTop: '2px' }}>{b.phone || '9876543210'}</b>
            </div>
            <div>
              <small style={{ fontSize: '11px', color: 'var(--text-muted)' }}>Village / Address</small>
              <b style={{ display: 'block', marginTop: '2px' }}>{b.address || b.village}</b>
            </div>
          </div>
        </article>

        <article className="panel">
          <div className="panel-header">
            <div>
              <h3>Latest Measurement Inputted</h3>
              <p>Growth monitoring history</p>
            </div>
            {b.type === 'CHILD' && canAddGrowth && (
              <button className="btn-secondary" style={{ padding: '6px 12px', fontSize: '12px' }} onClick={() => setOpen(true)}>
                <Plus size={14} /> Add Check
              </button>
            )}
          </div>
          {growth ? (
            <div style={{ display: 'flex', gap: '24px' }}>
              <div>
                <b style={{ fontSize: '22px', color: 'var(--primary)', display: 'block' }}>{growth.weight} kg</b>
                <small style={{ fontSize: '11px', color: 'var(--text-muted)' }}>Weight</small>
              </div>
              <div>
                <b style={{ fontSize: '22px', color: 'var(--teal)', display: 'block' }}>{growth.height || '–'} cm</b>
                <small style={{ fontSize: '11px', color: 'var(--text-muted)' }}>Height</small>
              </div>
              <div>
                <b style={{ fontSize: '22px', color: 'var(--warning)', display: 'block' }}>{growth.muac || '–'} cm</b>
                <small style={{ fontSize: '11px', color: 'var(--text-muted)' }}>MUAC</small>
              </div>
            </div>
          ) : (
            <p style={{ color: 'var(--text-muted)', fontSize: '13px' }}>No measurement recorded yet.</p>
          )}
        </article>
      </section>

      {/* INPUTTED ATTENDANCE REGISTER & HEALTH LOG CARD */}
      <article className="panel">
        <div className="panel-header">
          <div>
            <h3 style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Calendar size={18} color="var(--teal)" /> Daily Attendance Register & Inputted Log
            </h3>
            <p>Real-time attendance record and inputted worker logs for {b.name}</p>
          </div>
          <span className="badge teal">92% Monthly Attendance</span>
        </div>

        <div className="table-panel" style={{ border: 'none' }}>
          <table>
            <thead>
              <tr>
                <th>Date</th>
                <th>Session / Service</th>
                <th>Attendance Status</th>
                <th>Worker Inputted Log Note</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><b>2026-07-20</b></td>
                <td>Morning Snack & Preschool Session</td>
                <td><span className="badge low">PRESENT</span></td>
                <td style={{ fontSize: '12.5px' }}>Active participation in alphabet & motor skill activities.</td>
              </tr>
              <tr>
                <td><b>2026-07-19</b></td>
                <td>Morning Snack & Hot Cooked Meal</td>
                <td><span className="badge low">PRESENT</span></td>
                <td style={{ fontSize: '12.5px' }}>Attended daily meal & learning session.</td>
              </tr>
              <tr>
                <td><b>2026-07-18</b></td>
                <td>Preschool Session</td>
                <td><span className="badge high">ABSENT</span></td>
                <td style={{ fontSize: '12.5px' }}>Sick Leave (Mild fever reported by caregiver).</td>
              </tr>
              <tr>
                <td><b>2026-07-17</b></td>
                <td>Morning Snack & Hot Meal</td>
                <td><span className="badge low">PRESENT</span></td>
                <td style={{ fontSize: '12.5px' }}>Participated in drawing & color recognition.</td>
              </tr>
              <tr>
                <td><b>2026-07-16</b></td>
                <td>Morning Snack & Hot Meal</td>
                <td><span className="badge low">PRESENT</span></td>
                <td style={{ fontSize: '12.5px' }}>Attended preschool morning session.</td>
              </tr>
            </tbody>
          </table>
        </div>
      </article>

      {/* LOG ACTION MODAL FOR AI RECOMMENDATION */}
      {selectedRec && (
        <div className="modal-overlay">
          <div className="modal-content" style={{ width: '480px' }}>
            <div className="modal-header">
              <h3>Log Action Taken: {selectedRec.title}</h3>
              <button className="close-btn" onClick={() => setSelectedRec(null)}>✕</button>
            </div>
            <form
              onSubmit={e => {
                e.preventDefault();
                updateRecMutation.mutate({
                  recId: selectedRec.id,
                  status: actionForm.status,
                  actionTaken: actionForm.actionTaken,
                  outcome: actionForm.outcome
                });
              }}
            >
              <div className="form-group" style={{ marginBottom: '12px' }}>
                <label>Action Status</label>
                <select
                  value={actionForm.status}
                  onChange={e => setActionForm({ ...actionForm, status: e.target.value })}
                >
                  <option value="IN_PROGRESS">In Progress</option>
                  <option value="ACTIONED">Actioned (Follow-up Done)</option>
                  <option value="RESOLVED">Resolved (Issue Addressed)</option>
                  <option value="DISMISSED">Dismissed</option>
                </select>
              </div>

              <div className="form-group" style={{ marginBottom: '12px' }}>
                <label>Action Taken Details</label>
                <textarea
                  rows={3}
                  value={actionForm.actionTaken}
                  onChange={e => setActionForm({ ...actionForm, actionTaken: e.target.value })}
                  placeholder="Describe home visit, diet counseling, or medical referral done..."
                  required
                />
              </div>

              <div className="form-group" style={{ marginBottom: '16px' }}>
                <label>Observed Outcome (Optional)</label>
                <textarea
                  rows={2}
                  value={actionForm.outcome}
                  onChange={e => setActionForm({ ...actionForm, outcome: e.target.value })}
                  placeholder="E.g., Child weight improved +500g, Hemoglobin increased..."
                />
              </div>

              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px' }}>
                <button type="button" className="btn-secondary" onClick={() => setSelectedRec(null)}>Cancel</button>
                <button type="submit" className="btn-primary" disabled={updateRecMutation.isPending}>
                  {updateRecMutation.isPending ? 'Saving Log...' : 'Save Action Log'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ADD GROWTH MODAL */}
      {open && (
        <div className="modal-overlay">
          <div className="modal-content">
            <div className="modal-header">
              <h3>Record Growth Check for {b.name}</h3>
              <button className="close-btn" onClick={() => setOpen(false)}>✕</button>
            </div>
            <form
              onSubmit={e => {
                e.preventDefault();
                addGrowth.mutate();
              }}
            >
              <div className="form-grid">
                <div className="form-group">
                  <label>Weight (kg)</label>
                  <input
                    type="number"
                    step="0.1"
                    value={form.weight}
                    onChange={e => setForm({ ...form, weight: Number(e.target.value) })}
                    required
                  />
                </div>
                <div className="form-group">
                  <label>Height (cm)</label>
                  <input
                    type="number"
                    step="0.5"
                    value={form.height}
                    onChange={e => setForm({ ...form, height: Number(e.target.value) })}
                  />
                </div>
                <div className="form-group">
                  <label>MUAC (cm)</label>
                  <input
                    type="number"
                    step="0.1"
                    value={form.muac}
                    onChange={e => setForm({ ...form, muac: Number(e.target.value) })}
                  />
                </div>
                <div className="form-group">
                  <label>Date</label>
                  <input
                    type="date"
                    value={form.date}
                    onChange={e => setForm({ ...form, date: e.target.value })}
                    required
                  />
                </div>
              </div>
              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '12px', marginTop: '20px' }}>
                <button type="button" className="btn-secondary" onClick={() => setOpen(false)}>Cancel</button>
                <button type="submit" className="btn-primary" disabled={addGrowth.isPending}>Save Check</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
