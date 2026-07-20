import { useState, useEffect } from 'react';
import api from '../api';
import { Sparkles, AlertTriangle, Info, ShieldAlert, CheckCircle } from 'lucide-react';

export default function AIInsightsBanner() {
  const [insights, setInsights] = useState<any[]>([]);
  const [disclaimer, setDisclaimer] = useState<string>('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchInsights();
  }, []);

  const fetchInsights = async () => {
    try {
      const res = await api.get('/ai/dashboard-insights');
      setInsights(res.data.insights || []);
      setDisclaimer(res.data.disclaimer || '');
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return null;

  return (
    <div style={{ marginBottom: '24px' }}>
      <div
        className="panel"
        style={{
          background: 'linear-gradient(135deg, rgba(13, 148, 136, 0.08) 0%, rgba(234, 88, 12, 0.05) 100%)',
          border: '1px solid rgba(13, 148, 136, 0.2)',
          padding: '20px'
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '16px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <div
              style={{
                width: '36px',
                height: '36px',
                borderRadius: '10px',
                backgroundColor: 'var(--teal)',
                color: '#fff',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}
            >
              <Sparkles size={20} />
            </div>
            <div>
              <h3 style={{ fontSize: '18px', margin: 0, fontFamily: "'Playfair Display', serif" }}>
                AI Intelligence & Decision Support
              </h3>
              <small style={{ color: 'var(--text-muted)' }}>Automated pattern detection and actionable suggestions</small>
            </div>
          </div>
          <span className="badge teal" style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
            <Sparkles size={12} /> AI Live Engine
          </span>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '12px' }}>
          {insights.map((item, idx) => (
            <div
              key={idx}
              style={{
                padding: '14px',
                borderRadius: '10px',
                backgroundColor: 'var(--bg-card)',
                border: '1px solid var(--border-color)',
                display: 'flex',
                gap: '12px',
                alignItems: 'flex-start'
              }}
            >
              {item.type === 'ALERT' ? (
                <ShieldAlert size={20} style={{ color: 'var(--danger)', flexShrink: 0, marginTop: '2px' }} />
              ) : item.type === 'WARNING' ? (
                <AlertTriangle size={20} style={{ color: 'var(--warning)', flexShrink: 0, marginTop: '2px' }} />
              ) : (
                <Info size={20} style={{ color: 'var(--teal)', flexShrink: 0, marginTop: '2px' }} />
              )}
              <div>
                <span
                  className={`badge ${item.type === 'ALERT' ? 'high' : item.type === 'WARNING' ? 'moderate' : 'low'}`}
                  style={{ fontSize: '10px', padding: '2px 6px', marginBottom: '4px', display: 'inline-block' }}
                >
                  {item.category}
                </span>
                <p style={{ margin: 0, fontSize: '13px', color: 'var(--text-main)', lineHeight: '1.4' }}>
                  {item.text}
                </p>
              </div>
            </div>
          ))}
        </div>

        {disclaimer && (
          <div
            style={{
              marginTop: '16px',
              padding: '10px 14px',
              borderRadius: '8px',
              backgroundColor: 'var(--warning-light)',
              color: 'var(--warning-dark)',
              fontSize: '11.5px',
              display: 'flex',
              alignItems: 'center',
              gap: '8px'
            }}
          >
            <CheckCircle size={14} style={{ flexShrink: 0 }} />
            <span>{disclaimer}</span>
          </div>
        )}
      </div>
    </div>
  );
}
