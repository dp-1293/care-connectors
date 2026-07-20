import { useState, useEffect, useRef } from 'react';
import api from '../api';
import { Doughnut } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend
} from 'chart.js';
import {
  Cloud,
  Sun,
  CloudRain,
  Wind,
  Calendar,
  Utensils,
  PieChart as PieIcon,
  CheckCircle2,
  AlertCircle,
  Search,
  Building2,
  Globe
} from 'lucide-react';

ChartJS.register(ArcElement, Tooltip, Legend);

export default function WeeklyNutrition() {
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  // Search & Filter State
  const [selectedState, setSelectedState] = useState<string>('');
  const [selectedDistrict, setSelectedDistrict] = useState<string>('');
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [selectedCenterId, setSelectedCenterId] = useState<string>('');
  const [selectedWeek, setSelectedWeek] = useState<string>('Current Week');
  const [showSearchDropdown, setShowSearchDropdown] = useState<boolean>(false);

  const searchRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    fetchData();
  }, [selectedState, selectedDistrict, searchTerm, selectedCenterId, selectedWeek]);

  // Handle clicking outside of search dropdown
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(e.target as Node)) {
        setShowSearchDropdown(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const fetchData = async () => {
    try {
      const res = await api.get('/nutrition/weekly', {
        params: {
          state: selectedState || undefined,
          district: selectedDistrict || undefined,
          search: searchTerm || undefined,
          centerId: selectedCenterId || undefined,
          week: selectedWeek
        }
      });
      setData(res.data);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  const handleStateChange = (st: string) => {
    setSelectedState(st);
    setSelectedDistrict('');
    setSelectedCenterId('');
  };

  const handleDistrictChange = (dist: string) => {
    setSelectedDistrict(dist);
    setSelectedCenterId('');
  };

  if (loading) {
    return <div className="page"><p>Loading Nationwide Regional Nutritional Dashboard...</p></div>;
  }

  const center = data?.selectedCenter || {};
  const weather = data?.weather || {};
  const foodDist = data?.foodDistribution || [];
  const nutrients = data?.nutrientTargets || [];
  const filteredCenters = data?.filteredCenters || [];
  const allStates = data?.allStates || [];
  const availableDistricts = data?.availableDistricts || [];

  const pieChartData = {
    labels: foodDist.map((x: any) => x.name),
    datasets: [
      {
        data: foodDist.map((x: any) => x.percentage),
        backgroundColor: foodDist.map((x: any) => x.color),
        borderWidth: 2,
        borderColor: '#ffffff'
      }
    ]
  };

  return (
    <div className="page">
      {/* HEADER SECTION */}
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          gap: '20px',
          marginBottom: '20px',
          flexWrap: 'wrap'
        }}
      >
        {/* TITLE SECTION */}
        <div>
          <div className="eyebrow" style={{ color: 'var(--teal)', fontWeight: 700, letterSpacing: '0.08em', marginBottom: '2px' }}>
            ICDS INDIA • NATIONWIDE MONITORING
          </div>
          <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: '30px', fontWeight: 700, color: 'var(--text-main)', margin: 0 }}>
            Nutritional Dashboard
          </h2>
          <div style={{ fontSize: '18px', fontWeight: 700, color: 'var(--teal)', marginTop: '2px', fontFamily: "'Playfair Display', serif" }}>
            Weekly Basis — On Average Nutritional Requirements
          </div>
          <p style={{ fontSize: '13px', color: 'var(--text-muted)', marginTop: '4px' }}>
            Monitoring food distribution fulfillment and nutrient targets across Anganwadi Centres in India.
          </p>
        </div>

        {/* WEATHER TODAY WIDGET */}
        <div
          style={{
            padding: '12px 18px',
            borderRadius: '12px',
            backgroundColor: 'var(--teal-light)',
            border: '1px solid rgba(13, 148, 136, 0.25)',
            boxShadow: 'var(--shadow-sm)'
          }}
        >
          <small style={{ fontSize: '10.5px', fontWeight: 700, textTransform: 'uppercase', color: 'var(--teal)', display: 'block', letterSpacing: '0.05em' }}>
            Weather Today ({center.village || 'Local Region'})
          </small>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginTop: '4px' }}>
            {weather.icon === 'rain' ? (
              <CloudRain size={26} color="var(--teal)" />
            ) : weather.icon === 'sun' ? (
              <Sun size={26} color="#eab308" />
            ) : weather.icon === 'wind' ? (
              <Wind size={26} color="var(--primary)" />
            ) : (
              <Cloud size={26} color="var(--teal)" />
            )}
            <div>
              <b style={{ fontSize: '20px', color: 'var(--text-main)', lineHeight: 1 }}>{weather.temp}°C</b>
              <small style={{ display: 'block', fontSize: '11px', color: 'var(--text-muted)', marginTop: '2px' }}>
                {weather.condition}
              </small>
            </div>
          </div>
        </div>
      </div>

      {/* NATIONWIDE ANGANWADI SEARCH & LOCATION FILTER BAR */}
      <div
        className="panel"
        style={{
          padding: '20px 24px',
          marginBottom: '24px',
          backgroundColor: 'var(--bg-card)',
          border: '1px solid var(--border-color)',
          borderRadius: 'var(--radius)',
          boxShadow: 'var(--shadow-sm)'
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '16px', flexWrap: 'wrap', gap: '10px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Globe size={18} color="var(--teal)" />
            <b style={{ fontSize: '15px', color: 'var(--text-main)' }}>
              Search & Select Any Anganwadi Centre in India (State & District Wise)
            </b>
          </div>
          <span className="badge teal" style={{ fontSize: '11px' }}>
            {filteredCenters.length} Centres Found
          </span>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 1fr 1fr 1.2fr', gap: '14px', alignItems: 'center' }}>
          {/* SEARCH INPUT BAR WITH LIVE MATCHES DROPDOWN */}
          <div ref={searchRef} style={{ position: 'relative' }}>
            <div className="search-box" style={{ maxWidth: '100%', backgroundColor: 'var(--bg-main)' }}>
              <Search size={16} color="var(--text-muted)" />
              <input
                type="text"
                placeholder="Type to search Anganwadi, village..."
                value={searchTerm}
                onFocus={() => setShowSearchDropdown(true)}
                onChange={e => {
                  setSearchTerm(e.target.value);
                  setShowSearchDropdown(true);
                  setSelectedCenterId('');
                }}
              />
            </div>

            {/* LIVE AUTOCOMPLETE MATCHES */}
            {showSearchDropdown && searchTerm && (
              <div
                style={{
                  position: 'absolute',
                  top: '100%',
                  left: 0,
                  right: 0,
                  marginTop: '4px',
                  backgroundColor: 'var(--bg-card)',
                  border: '1px solid var(--border-color)',
                  borderRadius: '10px',
                  boxShadow: 'var(--shadow-lg)',
                  maxHeight: '260px',
                  overflowY: 'auto',
                  zIndex: 50
                }}
              >
                {filteredCenters.length > 0 ? (
                  filteredCenters.map((c: any) => (
                    <div
                      key={c.id}
                      onClick={() => {
                        setSelectedCenterId(c.id);
                        setSearchTerm(c.name);
                        setShowSearchDropdown(false);
                      }}
                      style={{
                        padding: '10px 14px',
                        borderBottom: '1px solid var(--border-color)',
                        cursor: 'pointer',
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        fontSize: '12.5px',
                        backgroundColor: selectedCenterId === c.id ? 'var(--teal-light)' : 'transparent'
                      }}
                    >
                      <div>
                        <b style={{ color: 'var(--text-main)', display: 'block' }}>{c.name}</b>
                        <small style={{ color: 'var(--text-muted)' }}>Village: {c.village} • AWC Code: {c.code}</small>
                      </div>
                      <span className="badge" style={{ backgroundColor: 'var(--bg-main)', color: 'var(--teal)', fontSize: '10.5px' }}>
                        {c.district}, {c.state}
                      </span>
                    </div>
                  ))
                ) : (
                  <div style={{ padding: '14px', fontSize: '12.5px', color: 'var(--text-muted)', textAlign: 'center' }}>
                    No matching Anganwadi found
                  </div>
                )}
              </div>
            )}
          </div>

          {/* STATE SELECTOR */}
          <div>
            <select
              value={selectedState}
              onChange={e => handleStateChange(e.target.value)}
              className="filter-select"
              style={{ width: '100%', padding: '10px 14px' }}
            >
              <option value="">All States (India)</option>
              {allStates.map((st: string) => (
                <option key={st} value={st}>
                  {st}
                </option>
              ))}
            </select>
          </div>

          {/* DISTRICT SELECTOR */}
          <div>
            <select
              value={selectedDistrict}
              onChange={e => handleDistrictChange(e.target.value)}
              className="filter-select"
              style={{ width: '100%', padding: '10px 14px' }}
            >
              <option value="">All Districts</option>
              {availableDistricts.map((d: string) => (
                <option key={d} value={d}>
                  {d}
                </option>
              ))}
            </select>
          </div>

          {/* ANGANWADI CENTRE DROPDOWN */}
          <div>
            <select
              value={selectedCenterId || center.id}
              onChange={e => setSelectedCenterId(e.target.value)}
              className="filter-select"
              style={{ width: '100%', padding: '10px 14px', fontWeight: 600, borderColor: 'var(--teal)' }}
            >
              {filteredCenters.map((c: any) => (
                <option key={c.id} value={c.id}>
                  {c.name} ({c.village})
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* SELECTED REGION HIGHLIGHT BANNER */}
      <div
        style={{
          padding: '20px 24px',
          borderRadius: 'var(--radius)',
          background: 'linear-gradient(135deg, #0f3834 0%, #1b5952 100%)',
          color: '#ffffff',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: '24px',
          boxShadow: 'var(--shadow-md)'
        }}
      >
        <div>
          <span style={{ fontSize: '11px', fontWeight: 700, letterSpacing: '0.08em', color: 'var(--teal-light)', textTransform: 'uppercase', display: 'flex', alignItems: 'center', gap: '6px' }}>
            <Building2 size={14} /> ACTIVE ANGANWADI CENTRE REGION
          </span>
          <h3 style={{ margin: '4px 0 0', fontFamily: "'Playfair Display', serif", fontSize: '24px', color: '#ffffff' }}>
            {center.name || 'Anekal Anganwadi Centre'}
          </h3>
          <p style={{ margin: '4px 0 0', fontSize: '12.5px', color: 'rgba(255,255,255,0.85)' }}>
            Code: <b>{center.code || 'AWC-001'}</b> • Village: <b>{center.village || 'Local'}</b> • Gram Panchayat: <b>{center.gramPanchayat || 'Gram Panchayat'}</b> • District: <b>{center.district}</b> • State: <b>{center.state}</b>
          </p>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <Calendar size={16} color="var(--teal-light)" />
          <select
            value={selectedWeek}
            onChange={e => setSelectedWeek(e.target.value)}
            style={{
              padding: '6px 12px',
              borderRadius: '6px',
              border: 'none',
              fontSize: '12.5px',
              fontWeight: 600,
              backgroundColor: 'rgba(255,255,255,0.15)',
              color: '#fff'
            }}
          >
            <option value="Current Week" style={{ color: '#000' }}>Current Week</option>
            <option value="Week 1" style={{ color: '#000' }}>Week 1 (1st - 7th)</option>
            <option value="Week 2" style={{ color: '#000' }}>Week 2 (8th - 14th)</option>
            <option value="Week 3" style={{ color: '#000' }}>Week 3 (15th - 21st)</option>
            <option value="Week 4" style={{ color: '#000' }}>Week 4 (22nd - 28th)</option>
          </select>
        </div>
      </div>

      {/* WEATHER ADVISORY BANNER */}
      {weather.warning && (
        <div
          style={{
            padding: '12px 16px',
            borderRadius: '8px',
            backgroundColor: 'var(--warning-light)',
            color: 'var(--warning-dark)',
            fontSize: '12.5px',
            display: 'flex',
            alignItems: 'center',
            gap: '10px',
            marginBottom: '24px'
          }}
        >
          <AlertCircle size={18} style={{ flexShrink: 0 }} />
          <span><b>Weather Advisory for {center.village || 'Region'}:</b> {weather.warning}</span>
        </div>
      )}

      {/* MAIN CONTENT: PIE CHART & PERCENTAGE BREAKDOWN MATCHING SKETCH */}
      <div className="grid-2" style={{ marginBottom: '24px' }}>
        {/* PIE CHART VISUAL PANEL */}
        <div className="panel">
          <div className="panel-header">
            <div>
              <h3 style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <PieIcon size={18} color="var(--primary)" /> Nutritional Requirement Distribution
              </h3>
              <p>Average weekly fulfillment breakdown by food category</p>
            </div>
          </div>

          <div style={{ display: 'flex', justifyContent: 'center', padding: '16px 0' }}>
            <div style={{ width: '280px', height: '280px' }}>
              <Doughnut
                data={pieChartData}
                options={{
                  cutout: '55%',
                  plugins: {
                    legend: { position: 'bottom' }
                  }
                }}
              />
            </div>
          </div>
        </div>

        {/* PERCENTAGE METRIC BREAKDOWN LIST MATCHING SKETCH (75% Rice, 25% Fruit, 40% Egg, 60% Milk) */}
        <div className="panel">
          <div className="panel-header">
            <div>
              <h3>Average Requirement Percentages</h3>
              <p>Weekly fulfillment metric per food group for {center.name}</p>
            </div>
          </div>

          <div style={{ display: 'grid', gap: '12px' }}>
            {foodDist.map((item: any) => (
              <div
                key={item.name}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  padding: '14px 18px',
                  borderRadius: '10px',
                  backgroundColor: 'var(--bg-main)',
                  borderLeft: `5px solid ${item.color}`
                }}
              >
                <div>
                  <b style={{ fontSize: '15px', display: 'block', color: 'var(--text-main)' }}>
                    {item.name}
                  </b>
                  <small style={{ color: 'var(--text-muted)' }}>Target Category: {item.category}</small>
                </div>

                <div style={{ textAlign: 'right' }}>
                  <b style={{ fontSize: '24px', color: item.color }}>{item.percentage}%</b>
                  <small style={{ display: 'block', color: 'var(--text-muted)', fontSize: '11px' }}>Requirement Met</small>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* NUTRIENT TARGET PROGRESS BARS */}
      <div className="panel" style={{ marginBottom: '24px' }}>
        <div className="panel-header">
          <div>
            <h3>Weekly Calorie & Micronutrient Target Tracking</h3>
            <p>Average daily intake vs ICDS recommended targets for children & mothers in {center.village || 'this region'}</p>
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '16px' }}>
          {nutrients.map((n: any) => (
            <div key={n.name} style={{ padding: '14px', borderRadius: '10px', backgroundColor: 'var(--bg-main)', border: '1px solid var(--border-color)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '6px', fontSize: '13px' }}>
                <b>{n.name}</b>
                <span className="badge low">{n.percentage}% Target</span>
              </div>
              <b style={{ fontSize: '20px', color: 'var(--primary)', display: 'block' }}>
                {n.current} <small style={{ fontSize: '12px', color: 'var(--text-muted)' }}>/ {n.target} {n.unit}</small>
              </b>
              <div style={{ height: '8px', borderRadius: '4px', backgroundColor: 'var(--border-color)', marginTop: '8px', overflow: 'hidden' }}>
                <div style={{ width: `${n.percentage}%`, height: '100%', backgroundColor: 'var(--teal)' }} />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* DAILY MEAL DISTRIBUTION SCHEDULE */}
      <div className="panel">
        <div className="panel-header">
          <div>
            <h3 style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Utensils size={18} color="var(--teal)" /> Weekly Anganwadi Meal Schedule & Log
            </h3>
            <p>Daily meal menu served at {center.name}</p>
          </div>
        </div>

        <div className="table-panel" style={{ border: 'none' }}>
          <table>
            <thead>
              <tr>
                <th>Day</th>
                <th>Morning Snack / Supplement</th>
                <th>Hot Cooked Meal (Lunch)</th>
                <th>Beneficiaries Served</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {data?.dailyMealLogs?.map((log: any) => (
                <tr key={log.day}>
                  <td><b>{log.day}</b></td>
                  <td>{log.morningSnack}</td>
                  <td><b>{log.hotMeal}</b></td>
                  <td><b>{log.beneficiaryCount} Children & Mothers</b></td>
                  <td>
                    <span className="badge low" style={{ display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                      <CheckCircle2 size={12} /> Distributed
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
