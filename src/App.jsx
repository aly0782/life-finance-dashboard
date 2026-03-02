import React, { useState, useEffect } from 'react';
import { Plus, Minus, Calendar } from 'lucide-react';

const FinanceDashboard = () => {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [selectedMonth, setSelectedMonth] = useState('April');

  const [pilatesSchedule, setPilatesSchedule] = useState(() => {
    const saved = localStorage.getItem('pilatesSchedule');
    return saved ? JSON.parse(saved) : {
      April: { active: true, hoursPerWeek: 12, classesPerWeek: 6, totalHours: 48, startDate: '2026-04-01', endDate: '2026-04-30' },
      May: { active: true, hoursPerWeek: 12, classesPerWeek: 6, totalHours: 48, startDate: '2026-05-01', endDate: '2026-05-31' },
      June: { active: true, hoursPerWeek: 12, classesPerWeek: 6, totalHours: 48, startDate: '2026-06-01', endDate: '2026-06-30' },
      July: { active: true, hoursPerWeek: 12, classesPerWeek: 6, totalHours: 48, startDate: '2026-07-01', endDate: '2026-07-31' },
    };
  });

  const [brunoCashing, setBrunoCashing] = useState(() => {
    const saved = localStorage.getItem('brunoCashing');
    return saved ? JSON.parse(saved) : [
      { id: 1, month: 'April', hoursWorked: 48, hourlyRate: 20.83, totalIncome: 1000, invoiceSent: false, cashed: false },
      { id: 2, month: 'May', hoursWorked: 48, hourlyRate: 20.83, totalIncome: 1000, invoiceSent: false, cashed: false },
      { id: 3, month: 'June', hoursWorked: 48, hourlyRate: 20.83, totalIncome: 1000, invoiceSent: false, cashed: false },
    ];
  });

  useEffect(() => {
    localStorage.setItem('pilatesSchedule', JSON.stringify(pilatesSchedule));
    localStorage.setItem('brunoCashing', JSON.stringify(brunoCashing));
  }, [pilatesSchedule, brunoCashing]);

  const updatePilates = (month, field, value) => {
    const updated = { ...pilatesSchedule };
    if (field === 'hoursPerWeek') {
      updated[month].hoursPerWeek = Math.max(0, value);
      updated[month].totalHours = Math.max(0, value) * 4;
    } else if (field === 'classesPerWeek') {
      updated[month].classesPerWeek = Math.max(0, value);
    } else {
      updated[month][field] = value;
    }
    setPilatesSchedule(updated);
  };

  const addToGoogleCalendar = (month) => {
    const schedule = pilatesSchedule[month];
    if (!schedule.active) return;
    const startISO = schedule.startDate.replace(/-/g, '');
    const endISO = new Date(new Date(schedule.endDate).getTime() + 86400000).toISOString().split('T')[0].replace(/-/g, '');
    const url = `https://calendar.google.com/calendar/r/eventedit?text=Keeana Pilates ${schedule.hoursPerWeek}h&dates=${startISO}/${endISO}`;
    window.open(url, '_blank');
  };

  return (
    <div style={{ maxWidth: '480px', margin: '0 auto', background: '#f8f9ff', minHeight: '100vh', fontFamily: 'Segoe UI, sans-serif' }}>
      <style>{`
        * { margin: 0; padding: 0; box-sizing: border-box; }
        body { background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); }
        .header { background: linear-gradient(135deg, #667eea, #764ba2); color: white; padding: 24px 20px; text-align: center; box-shadow: 0 8px 32px rgba(102, 126, 234, 0.3); }
        .header h1 { font-size: 32px; font-weight: 700; margin-bottom: 4px; }
        .content { padding: 20px; padding-bottom: 100px; }
        .card { background: white; border-radius: 16px; padding: 20px; margin-bottom: 16px; box-shadow: 0 4px 16px rgba(0,0,0,0.08); }
        .stat { background: linear-gradient(135deg, #667eea, #764ba2); color: white; border-radius: 16px; padding: 24px; text-align: center; margin-bottom: 12px; box-shadow: 0 4px 16px rgba(102, 126, 234, 0.3); }
        .stat.green { background: linear-gradient(135deg, #11998e, #38ef7d); box-shadow: 0 4px 16px rgba(17, 153, 142, 0.3); }
        .stat.orange { background: linear-gradient(135deg, #ee0979, #ff6a00); box-shadow: 0 4px 16px rgba(238, 9, 121, 0.3); }
        .stat-val { font-size: 28px; font-weight: 700; margin: 8px 0; }
        .nav { position: fixed; bottom: 0; left: 0; right: 0; max-width: 480px; margin: 0 auto; background: white; border-top: 2px solid #f0f0f0; display: flex; justify-content: space-around; box-shadow: 0 -4px 16px rgba(0,0,0,0.1); }
        .nav-btn { flex: 1; padding: 12px 8px; border: none; background: none; cursor: pointer; border-top: 3px solid transparent; font-weight: 600; font-size: 11px; color: #999; transition: all 0.3s; }
        .nav-btn.active { color: #667eea; border-top-color: #667eea; }
        .btn { padding: 10px 14px; border: none; border-radius: 8px; cursor: pointer; font-weight: 600; transition: all 0.3s; }
        .btn-plus { background: linear-gradient(135deg, #11998e, #38ef7d); color: white; }
        .btn-minus { background: linear-gradient(135deg, #ff6b6b, #ee5a6f); color: white; }
        .hours-box { font-size: 36px; font-weight: 700; color: #667eea; text-align: center; }
        input, select { width: 100%; padding: 10px; border: 2px solid #e0e0e0; border-radius: 8px; font-size: 13px; margin-top: 4px; }
        input:focus { outline: none; border-color: #667eea; box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.1); }
        .badge { font-size: 11px; font-weight: 700; padding: 6px 12px; border-radius: 20px; background: #667eea; color: white; }
        .badge.paid { background: #11998e; }
      `}</style>

      <div className="header">
        <h1>Life & Finance</h1>
        <p>You & Keeana • Portugal & India</p>
      </div>

      <div className="content">
        {activeTab === 'dashboard' && (
          <div>
            <div className="stat green">
              <div style={{ fontSize: '12px' }}>Monthly Income</div>
              <div className="stat-val">€4,500</div>
            </div>
            <div className="stat orange">
              <div style={{ fontSize: '12px' }}>Keeana Hours</div>
              <div className="stat-val">{pilatesSchedule[selectedMonth]?.hoursPerWeek}h/w</div>
            </div>
            <div className="stat">
              <div style={{ fontSize: '12px' }}>Pending Payment</div>
              <div className="stat-val">€{brunoCashing.filter(b => !b.cashed).reduce((sum, b) => sum + b.totalIncome, 0)}</div>
            </div>
          </div>
        )}

        {activeTab === 'pilates' && (
          <div>
            <div style={{ display: 'flex', gap: '8px', marginBottom: '20px', overflowX: 'auto' }}>
              {['April', 'May', 'June', 'July'].map(m => (
                <button key={m} onClick={() => setSelectedMonth(m)} style={{ padding: '8px 16px', border: selectedMonth === m ? 'none' : '2px solid #667eea', background: selectedMonth === m ? 'linear-gradient(135deg, #667eea, #764ba2)' : 'white', color: selectedMonth === m ? 'white' : '#667eea', borderRadius: '8px', fontWeight: '600', whiteSpace: 'nowrap', cursor: 'pointer' }}>{m}</button>
              ))}
            </div>
            <div className="card">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
                <h3 style={{ fontSize: '20px', fontWeight: '700' }}>{selectedMonth}</h3>
                <button onClick={() => updatePilates(selectedMonth, 'active', !pilatesSchedule[selectedMonth].active)} style={{ padding: '8px 12px', border: 'none', borderRadius: '6px', background: pilatesSchedule[selectedMonth].active ? '#11998e' : '#ccc', color: 'white', fontWeight: '600', cursor: 'pointer' }}>
                  {pilatesSchedule[selectedMonth].active ? '✓' : '✗'}
                </button>
              </div>
              
              {pilatesSchedule[selectedMonth].active && (
                <>
                  <div style={{ marginBottom: '16px' }}>
                    <div style={{ fontSize: '12px', fontWeight: '700', color: '#667eea', marginBottom: '8px' }}>Hours/Week</div>
                    <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
                      <button className="btn btn-minus" onClick={() => updatePilates(selectedMonth, 'hoursPerWeek', pilatesSchedule[selectedMonth].hoursPerWeek - 1)}>−</button>
                      <div className="hours-box">{pilatesSchedule[selectedMonth].hoursPerWeek}h</div>
                      <button className="btn btn-plus" onClick={() => updatePilates(selectedMonth, 'hoursPerWeek', pilatesSchedule[selectedMonth].hoursPerWeek + 1)}>+</button>
                    </div>
                  </div>

                  <div style={{ marginBottom: '16px' }}>
                    <div style={{ fontSize: '12px', fontWeight: '700', color: '#667eea', marginBottom: '8px' }}>Classes/Week</div>
                    <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
                      <button className="btn btn-minus" onClick={() => updatePilates(selectedMonth, 'classesPerWeek', pilatesSchedule[selectedMonth].classesPerWeek - 1)}>−</button>
                      <div className="hours-box">{pilatesSchedule[selectedMonth].classesPerWeek}</div>
                      <button className="btn btn-plus" onClick={() => updatePilates(selectedMonth, 'classesPerWeek', pilatesSchedule[selectedMonth].classesPerWeek + 1)}>+</button>
                    </div>
                  </div>

                  <div style={{ background: 'linear-gradient(135deg, rgba(17, 153, 142, 0.1), rgba(56, 239, 125, 0.1))', padding: '16px', borderRadius: '12px', marginBottom: '16px', borderLeft: '4px solid #11998e' }}>
                    <div style={{ fontSize: '12px', fontWeight: '700', color: '#11998e', marginBottom: '4px' }}>Total Income</div>
                    <div style={{ fontSize: '24px', fontWeight: '700', color: '#11998e' }}>€{Math.round(pilatesSchedule[selectedMonth].totalHours * 20.83)}</div>
                  </div>

                  <button onClick={() => addToGoogleCalendar(selectedMonth)} style={{ width: '100%', padding: '12px', background: 'linear-gradient(135deg, #667eea, #764ba2)', color: 'white', border: 'none', borderRadius: '8px', fontWeight: '600', cursor: 'pointer', marginBottom: '16px' }}>📅 Add to Google Calendar</button>

                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
                    <div><label style={{ fontSize: '12px', fontWeight: '700', color: '#667eea' }}>Start</label><input type="date" value={pilatesSchedule[selectedMonth].startDate} onChange={e => updatePilates(selectedMonth, 'startDate', e.target.value)} /></div>
                    <div><label style={{ fontSize: '12px', fontWeight: '700', color: '#667eea' }}>End</label><input type="date" value={pilatesSchedule[selectedMonth].endDate} onChange={e => updatePilates(selectedMonth, 'endDate', e.target.value)} /></div>
                  </div>
                </>
              )}
            </div>
          </div>
        )}

        {activeTab === 'bruno' && (
          <div>
            {brunoCashing.map(item => (
              <div key={item.id} className="card" style={{ borderLeft: '4px solid #667eea' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
                  <div><div style={{ fontSize: '18px', fontWeight: '700' }}>{item.month}</div><div style={{ fontSize: '12px', color: '#666' }}>{item.hoursWorked}h</div></div>
                  <span className={`badge ${item.cashed ? 'paid' : ''}`}>{item.cashed ? '✓ Cashed' : item.invoiceSent ? '📧 Invoiced' : 'Pending'}</span>
                </div>
                <div style={{ background: 'linear-gradient(135deg, rgba(17, 153, 142, 0.1), rgba(56, 239, 125, 0.1))', padding: '12px', borderRadius: '8px', marginBottom: '12px' }}>
                  <div style={{ fontSize: '12px', color: '#11998e', fontWeight: '700' }}>Total</div>
                  <div style={{ fontSize: '24px', fontWeight: '700', color: '#11998e' }}>€{item.totalIncome}</div>
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px' }}>
                  <button onClick={() => { const u = brunoCashing.map(b => b.id === item.id ? {...b, invoiceSent: !b.invoiceSent} : b); setBrunoCashing(u); }} style={{ padding: '10px', border: 'none', borderRadius: '8px', background: item.invoiceSent ? '#ee0979' : '#ddd', color: item.invoiceSent ? 'white' : '#666', fontWeight: '600', cursor: 'pointer', fontSize: '12px' }}>
                    {item.invoiceSent ? '✓ Sent' : '○ Send'}
                  </button>
                  <button onClick={() => { const u = brunoCashing.map(b => b.id === item.id ? {...b, cashed: !b.cashed} : b); setBrunoCashing(u); }} style={{ padding: '10px', border: 'none', borderRadius: '8px', background: item.cashed ? '#11998e' : '#ddd', color: item.cashed ? 'white' : '#666', fontWeight: '600', cursor: 'pointer', fontSize: '12px' }}>
                    {item.cashed ? '✓ Paid' : '○ Pay'}
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="nav">
        <button className={`nav-btn ${activeTab === 'dashboard' ? 'active' : ''}`} onClick={() => setActiveTab('dashboard')}>
          <div style={{ fontSize: '24px', marginBottom: '4px' }}>📊</div>
          <div>Dashboard</div>
        </button>
        <button className={`nav-btn ${activeTab === 'pilates' ? 'active' : ''}`} onClick={() => setActiveTab('pilates')}>
          <div style={{ fontSize: '24px', marginBottom: '4px' }}>🧘‍♀️</div>
          <div>Pilates</div>
        </button>
        <button className={`nav-btn ${activeTab === 'bruno' ? 'active' : ''}`} onClick={() => setActiveTab('bruno')}>
          <div style={{ fontSize: '24px', marginBottom: '4px' }}>💰</div>
          <div>Bruno</div>
        </button>
      </div>
    </div>
  );
};

export default FinanceDashboard;
