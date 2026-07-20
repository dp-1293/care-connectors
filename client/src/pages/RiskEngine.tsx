import { useState, useEffect } from 'react';
import api from '../api';
import { ShieldAlert, RefreshCw, Sliders, Lock, TrendingUp, AlertTriangle, Package, MapPin, ClipboardList, Sparkles } from 'lucide-react';
import { useOutletContext } from 'react-router-dom';

export default function RiskEngine() {
  const { role } = (useOutletContext() as any) || { role: 'WORKER' };
  const canEditRules = ['SUPERVISOR', 'CDPO', 'ICDS_OFFICIAL', 'SUPER_ADMIN'].includes(role);

  const [rules, setRules] = useState<any[]>([]);
  const [predictiveData, setPredictiveData] = useState<any>(null);
  const [recommendationHistory, setRecommendationHistory] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [recalculating, setRecalculating] = useState(false);
  const [message, setMessage] = useState('');
  const [activeTab, setActiveTab] = useState<'RULES' | 'PREDICTIVE' | 'HISTORY'>('RULES');

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [rulesRes, predRes, historyRes] = await Promise.all([
        api.get('/risk-rules'),
        api.get('/ai/predictive-analytics'),
        api.get('/ai/recommendations')
      ]);
      setRules(rulesRes.data);
      setPredictiveData(predRes.data);
      setRecommendationHistory(historyRes.data);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  const handleRuleChange = (index: number, field: string, value: any) => {
    if (!canEditRules) return;
    const updated = [...rules];
    updated[index][field] = value;
    setRules(updated);
  };

  const handleSave = async () => {
    if (!canEditRules) {
      alert('Unauthorized: Only Supervisors, CDPO Officers, and Admins can update Risk Engine rules.');
      return;
    }
    setSaving(true);
    setMessage('');
    try {
      await api.put('/risk-rules', rules);
      setMessage('✅ Configurable weighted risk rules updated successfully.');
    } catch (err) {
      setMessage('❌ Failed to update rules.');
    } finally {
      setSaving(false);
    }
  };

  const handleRecalculate = async () => {
    setRecalculating(true);
    setMessage('');
    try {
      const res = await api.post('/risk-rules/recalculate');
      setMessage(`⚡ ${res.data.message}`);
      fetchData();
    } catch (err) {
      setMessage('❌ Error triggering risk engine recalculation.');
    } finally {
      setRecalculating(false);
    }
  };

  if (loading) {
    return <div className="page"><p>Loading Decision Support Risk Engine...</p></div>;
  }

  return (
    <div className="page">
      <div className="page-heading">
        <div>
          <h2>Decision Support & Risk Intelligence Engine</h2>
          <p>Configurable weighted risk scoring algorithm evaluating Child Nutrition, Attendance, Learning Delays, and Missed Vaccinations.</p>
        </div>

        <div style={{ display: 'flex', gap: '12px' }}>
          <button className="btn-secondary" onClick={handleRecalculate} disabled={recalculating}>
            <RefreshCw size={16} className={recalculating ? 'spin' : ''} />
            {recalculating ? 'Recalculating...' : 'Recalculate All Scores'}
          </button>
          {canEditRules && (
            <button className="btn-primary" onClick={handleSave} disabled={saving}>
              <Sliders size={16} />
              {saving ? 'Saving...' : 'Save Weighted Rules'}
            </button>
          )}
        </div>
      </div>

      {message && (
        <div style={{ padding: '12px 16px', borderRadius: '8px', backgroundColor: 'var(--teal-light)', color: 'var(--teal)', marginBottom: '20px', fontWeight: 600, fontSize: '13px' }}>
          {message}
        </div>
      )}

      {/* NAVIGATION TABS */}
      <div style={{ display: 'flex', gap: '8px', marginBottom: '20px', borderBottom: '1px solid var(--border-color)', paddingBottom: '8px' }}>
        <button
          className={`btn-${activeTab === 'RULES' ? 'primary' : 'secondary'}`}
          style={{ fontSize: '13px', padding: '8px 16px' }}
          onClick={() => setActiveTab('RULES')}
        >
          <Sliders size={14} /> Risk Rules Matrix
        </button>
        <button
          className={`btn-${activeTab === 'PREDICTIVE' ? 'primary' : 'secondary'}`}
          style={{ fontSize: '13px', padding: '8px 16px' }}
          onClick={() => setActiveTab('PREDICTIVE')}
        >
          <Sparkles size={14} /> Predictive Analytics Forecasts
        </button>
        <button
          className={`btn-${activeTab === 'HISTORY' ? 'primary' : 'secondary'}`}
          style={{ fontSize: '13px', padding: '8px 16px' }}
          onClick={() => setActiveTab('HISTORY')}
        >
          <ClipboardList size={14} /> AI Recommendation History ({recommendationHistory.length})
        </button>
      </div>

      {/* TAB 1: RULES MATRIX */}
      {activeTab === 'RULES' && (
        <>
          <div className="panel" style={{ marginBottom: '24px' }}>
            <div className="panel-header">
              <h3>Weighted Risk Evaluation Matrix</h3>
              {!canEditRules && (
                <span className="badge teal" style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                  <Lock size={12} /> Read-Only View ({role.replace('_', ' ')})
                </span>
              )}
            </div>

            <div style={{ display: 'grid', gap: '16px' }}>
              {rules.map((rule, idx) => (
                <div
                  key={rule.id}
                  style={{
                    display: 'grid',
                    gridTemplateColumns: '2fr 1fr 1fr 1fr 100px',
                    gap: '16px',
                    alignItems: 'center',
                    padding: '16px',
                    borderRadius: 'var(--radius)',
                    backgroundColor: 'var(--bg-main)',
                    border: '1px solid var(--border-color)'
                  }}
                >
                  <div>
                    <b style={{ fontSize: '14px', display: 'block' }}>{rule.key}</b>
                    <span style={{ fontSize: '12px', color: 'var(--text-muted)' }}>{rule.description}</span>
                  </div>

                  <div className="form-group">
                    <label>Weight Points (0-100)</label>
                    <input
                      type="number"
                      value={rule.weight}
                      disabled={!canEditRules}
                      onChange={e => handleRuleChange(idx, 'weight', Number(e.target.value))}
                    />
                  </div>

                  <div className="form-group">
                    <label>Threshold Cutoff</label>
                    <input
                      type="number"
                      step="0.1"
                      value={rule.threshold}
                      disabled={!canEditRules}
                      onChange={e => handleRuleChange(idx, 'threshold', Number(e.target.value))}
                    />
                  </div>

                  <div className="form-group">
                    <label>Rule Status</label>
                    <select
                      value={rule.enabled ? 'true' : 'false'}
                      disabled={!canEditRules}
                      onChange={e => handleRuleChange(idx, 'enabled', e.target.value === 'true')}
                    >
                      <option value="true">Active</option>
                      <option value="false">Disabled</option>
                    </select>
                  </div>

                  <div style={{ textAlign: 'center' }}>
                    <span className={`badge ${rule.weight >= 30 ? 'high' : 'moderate'}`}>
                      +{rule.weight} PTS
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="grid-2">
            <div className="panel">
              <div className="panel-header">
                <h3>Decision Engine Scoring Scale</h3>
              </div>
              <div style={{ display: 'grid', gap: '12px', fontSize: '13px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', padding: '10px', borderRadius: '8px', backgroundColor: 'var(--danger-light)', color: 'var(--danger)' }}>
                  <b>CRITICAL RISK (Score ≥ 70)</b>
                  <span>Immediate Medical & Nutrition Intervention</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', padding: '10px', borderRadius: '8px', backgroundColor: 'var(--danger-light)', color: '#c2410c' }}>
                  <b>HIGH RISK (Score 40 - 69)</b>
                  <span>Weekly Follow-up & IFA / Nutrition Counselling</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', padding: '10px', borderRadius: '8px', backgroundColor: 'var(--warning-light)', color: 'var(--warning)' }}>
                  <b>MODERATE RISK (Score 20 - 39)</b>
                  <span>Bi-weekly Growth Check & Attendance Reminders</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', padding: '10px', borderRadius: '8px', backgroundColor: 'var(--success-light)', color: 'var(--success)' }}>
                  <b>LOW RISK (Score 0 - 19)</b>
                  <span>Routine Anganwadi Monitoring</span>
                </div>
              </div>
            </div>

            <div className="panel">
              <div className="panel-header">
                <h3>Automated Recommendations Logic</h3>
              </div>
              <ul style={{ paddingLeft: '20px', fontSize: '13px', lineHeight: '1.7', color: 'var(--text-muted)' }}>
                <li><b>MUAC &lt; 11.5 cm:</b> Triggers SAM (Severe Acute Malnutrition) alert & NRC Referral recommendation.</li>
                <li><b>Attendance &lt; 60%:</b> Automatically notifies Supervisor & Home Visit recommendation logged.</li>
                <li><b>Preschool Score &lt; 45%:</b> Recommends story-telling and active play learning kit.</li>
                <li><b>Overdue Vaccine:</b> Alerts ANM/ASHA healthcare worker for doorstep vaccination drive.</li>
              </ul>
            </div>
          </div>
        </>
      )}

      {/* TAB 2: PREDICTIVE ANALYTICS */}
      {activeTab === 'PREDICTIVE' && predictiveData && (
        <div style={{ display: 'grid', gap: '20px' }}>
          <div className="grid-2">
            <div className="panel">
              <div className="panel-header">
                <h3 style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <TrendingUp size={18} color="var(--primary)" /> Children Likely to Become Undernourished
                </h3>
              </div>
              <div style={{ display: 'grid', gap: '10px' }}>
                {predictiveData.atRiskUndernourished?.length > 0 ? (
                  predictiveData.atRiskUndernourished.map((item: any) => (
                    <div key={item.id} style={{ padding: '12px', borderRadius: '8px', backgroundColor: 'var(--bg-main)' }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <b>{item.name}</b>
                        <span className="badge high">{item.confidence}% Confidence</span>
                      </div>
                      <small style={{ color: 'var(--text-muted)', display: 'block', margin: '4px 0' }}>Village: {item.village}</small>
                      <div style={{ fontSize: '12px', color: 'var(--text-main)' }}>
                        <b>Contributing Factors:</b> {item.factors.join(' • ')}
                      </div>
                    </div>
                  ))
                ) : (
                  <p style={{ fontSize: '13px', color: 'var(--text-muted)' }}>No high probability malnutrition forecast cases detected.</p>
                )}
              </div>
            </div>

            <div className="panel">
              <div className="panel-header">
                <h3 style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <AlertTriangle size={18} color="var(--warning)" /> Children at Risk of Developmental Delay
                </h3>
              </div>
              <div style={{ display: 'grid', gap: '10px' }}>
                {predictiveData.atRiskDevelopmentalDelay?.length > 0 ? (
                  predictiveData.atRiskDevelopmentalDelay.map((item: any) => (
                    <div key={item.id} style={{ padding: '12px', borderRadius: '8px', backgroundColor: 'var(--bg-main)' }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <b>{item.name}</b>
                        <span className="badge moderate">{item.confidence}% Confidence</span>
                      </div>
                      <small style={{ color: 'var(--text-muted)', display: 'block', margin: '4px 0' }}>Village: {item.village}</small>
                      <div style={{ fontSize: '12px', color: 'var(--text-main)' }}>
                        <b>Contributing Factors:</b> {item.factors.join(' • ')}
                      </div>
                    </div>
                  ))
                ) : (
                  <p style={{ fontSize: '13px', color: 'var(--text-muted)' }}>All children meeting target developmental milestones.</p>
                )}
              </div>
            </div>
          </div>

          <div className="grid-2">
            <div className="panel">
              <div className="panel-header">
                <h3 style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <MapPin size={18} color="var(--teal)" /> Villages Requiring Targeted Nutrition Interventions
                </h3>
              </div>
              <div style={{ display: 'grid', gap: '10px' }}>
                {predictiveData.villagesNeedingIntervention?.map((item: any, idx: number) => (
                  <div key={idx} style={{ padding: '12px', borderRadius: '8px', backgroundColor: 'var(--bg-main)' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <b>Village: {item.village}</b>
                      <span className="badge teal">{item.confidence}% Confidence</span>
                    </div>
                    <small style={{ color: 'var(--text-muted)', display: 'block', margin: '4px 0' }}>Active Cases: {item.riskCount}</small>
                    <div style={{ fontSize: '12px', color: 'var(--text-main)' }}>
                      <b>Forecast Factors:</b> {item.factors.join(' • ')}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="panel">
              <div className="panel-header">
                <h3 style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <Package size={18} color="var(--primary)" /> Anganwadi Inventory Shortage Forecasts
                </h3>
              </div>
              <div style={{ display: 'grid', gap: '10px' }}>
                {predictiveData.inventoryShortages?.map((item: any, idx: number) => (
                  <div key={idx} style={{ padding: '12px', borderRadius: '8px', backgroundColor: 'var(--warning-light)', color: 'var(--warning-dark)' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <b>{item.item} ({item.centerName})</b>
                      <span className="badge high">{item.confidence}% Confidence</span>
                    </div>
                    <small style={{ display: 'block', margin: '4px 0' }}>Current Qty: {item.quantity} | Minimum Threshold: {item.minQuantity}</small>
                    <div style={{ fontSize: '12px' }}>
                      <b>Contributing Factors:</b> {item.factors.join(' • ')}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 3: RECOMMENDATION HISTORY */}
      {activeTab === 'HISTORY' && (
        <div className="panel">
          <div className="panel-header">
            <h3>Supervisor AI Recommendation History & Resolution Tracker</h3>
            <p>Review how AI suggestions were handled across Anganwadi centers</p>
          </div>

          <div className="table-panel" style={{ border: 'none' }}>
            <table>
              <thead>
                <tr>
                  <th>Date</th>
                  <th>Beneficiary</th>
                  <th>Type & Title</th>
                  <th>Recommendation</th>
                  <th>Priority</th>
                  <th>Status</th>
                  <th>Action Taken & Outcome</th>
                  <th>Handled By</th>
                </tr>
              </thead>
              <tbody>
                {recommendationHistory.map((rec: any) => (
                  <tr key={rec.id}>
                    <td>{new Date(rec.createdAt).toLocaleDateString()}</td>
                    <td><b>{rec.beneficiary?.name || 'Center Level'}</b></td>
                    <td>
                      <b>{rec.title}</b>
                      <small style={{ display: 'block', color: 'var(--text-muted)' }}>Type: {rec.type}</small>
                    </td>
                    <td style={{ maxWidth: '240px', fontSize: '12px' }}>{rec.recommendation}</td>
                    <td>
                      <span className={`badge ${rec.priority.toLowerCase()}`}>{rec.priority}</span>
                    </td>
                    <td>
                      <span className={`badge ${rec.status === 'RESOLVED' || rec.status === 'ACTIONED' ? 'low' : 'moderate'}`}>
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
                        <span style={{ color: 'var(--text-muted)' }}>No action recorded</span>
                      )}
                    </td>
                    <td>{rec.actionedBy?.name || 'System / Pending'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
