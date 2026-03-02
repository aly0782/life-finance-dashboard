import React, { useState, useEffect } from 'react';

const App = () => {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [selectedMonth, setSelectedMonth] = useState('April');

  // ─── Pilates Schedule (localStorage) ───
  const [pilatesSchedule, setPilatesSchedule] = useState(() => {
    const saved = localStorage.getItem('pilatesSchedule');
    return saved ? JSON.parse(saved) : {
      April: { active: true, hoursPerWeek: 12, classesPerWeek: 6, totalHours: 48, startDate: '2026-04-01', endDate: '2026-04-30' },
      May: { active: true, hoursPerWeek: 12, classesPerWeek: 6, totalHours: 48, startDate: '2026-05-01', endDate: '2026-05-31' },
      June: { active: true, hoursPerWeek: 12, classesPerWeek: 6, totalHours: 48, startDate: '2026-06-01', endDate: '2026-06-30' },
      July: { active: true, hoursPerWeek: 12, classesPerWeek: 6, totalHours: 48, startDate: '2026-07-01', endDate: '2026-07-31' },
    };
  });

  // ─── Bruno Invoicing (localStorage) ───
  const [brunoCashing, setBrunoCashing] = useState(() => {
    const saved = localStorage.getItem('brunoCashing');
    return saved ? JSON.parse(saved) : [
      { id: 1, month: 'April', hoursWorked: 48, hourlyRate: 20.83, totalIncome: 1000, invoiceSent: false, cashed: false },
      { id: 2, month: 'May', hoursWorked: 48, hourlyRate: 20.83, totalIncome: 1000, invoiceSent: false, cashed: false },
      { id: 3, month: 'June', hoursWorked: 48, hourlyRate: 20.83, totalIncome: 1000, invoiceSent: false, cashed: false },
      { id: 4, month: 'July', hoursWorked: 48, hourlyRate: 20.83, totalIncome: 1000, invoiceSent: false, cashed: false },
    ];
  });

  // ─── Social Security (localStorage) ───
  const months12 = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
  const [socialSecurity, setSocialSecurity] = useState(() => {
    const saved = localStorage.getItem('socialSecurity');
    if (saved) return JSON.parse(saved);
    const init = {};
    months12.forEach(m => { init[m] = { you: false, keeana: false }; });
    // Mark Jan-Mar as paid by default
    ['Jan','Feb','Mar'].forEach(m => { init[m].you = true; init[m].keeana = true; });
    return init;
  });

  // ─── Expenses (localStorage) ───
  const defaultExpenses = {
    April: [
      { cat: 'Rent', amount: 1200 }, { cat: 'Utilities (Electric)', amount: 85 }, { cat: 'Utilities (Water)', amount: 35 },
      { cat: 'Utilities (Gas)', amount: 40 }, { cat: 'Utilities (Internet)', amount: 35 }, { cat: 'Groceries', amount: 400 },
      { cat: 'Transport', amount: 60 }, { cat: 'Gym', amount: 40 }, { cat: 'Subscriptions', amount: 45 },
      { cat: 'Dining Out', amount: 120 }, { cat: 'Phone Plans', amount: 30 }, { cat: 'Insurance', amount: 80 },
    ],
    May: [
      { cat: 'Rent', amount: 1200 }, { cat: 'Utilities (Electric)', amount: 85 }, { cat: 'Utilities (Water)', amount: 35 },
      { cat: 'Utilities (Gas)', amount: 40 }, { cat: 'Utilities (Internet)', amount: 35 }, { cat: 'Groceries', amount: 400 },
      { cat: 'Transport', amount: 60 }, { cat: 'Gym', amount: 40 }, { cat: 'Subscriptions', amount: 45 },
      { cat: 'Dining Out', amount: 120 }, { cat: 'Phone Plans', amount: 30 }, { cat: 'Insurance', amount: 80 },
    ],
    June: [
      { cat: 'Rent', amount: 1200 }, { cat: 'Utilities (Electric)', amount: 75 }, { cat: 'Utilities (Water)', amount: 30 },
      { cat: 'Utilities (Gas)', amount: 30 }, { cat: 'Utilities (Internet)', amount: 35 }, { cat: 'Groceries', amount: 380 },
      { cat: 'Transport', amount: 55 }, { cat: 'Gym', amount: 40 }, { cat: 'Subscriptions', amount: 45 },
      { cat: 'Dining Out', amount: 100 }, { cat: 'Phone Plans', amount: 30 }, { cat: 'Insurance', amount: 80 },
    ],
    July: [
      { cat: 'Rent', amount: 1200 }, { cat: 'Utilities (Electric)', amount: 90 }, { cat: 'Utilities (Water)', amount: 35 },
      { cat: 'Utilities (Gas)', amount: 25 }, { cat: 'Utilities (Internet)', amount: 35 }, { cat: 'Groceries', amount: 420 },
      { cat: 'Transport', amount: 65 }, { cat: 'Gym', amount: 40 }, { cat: 'Subscriptions', amount: 45 },
      { cat: 'Dining Out', amount: 130 }, { cat: 'Phone Plans', amount: 30 }, { cat: 'Insurance', amount: 80 },
    ],
  };
  const [expenses, setExpenses] = useState(() => {
    const saved = localStorage.getItem('expenses');
    return saved ? JSON.parse(saved) : defaultExpenses;
  });

  // ─── Receivables / Money Owed (localStorage) ───
  const [receivables, setReceivables] = useState(() => {
    const saved = localStorage.getItem('receivables');
    return saved ? JSON.parse(saved) : [
      { id: 1, debtor: 'Daniela', amount: 4500, amountPaid: 0, dateBorrowed: '2026-01-15', status: 'Outstanding', notes: '' },
    ];
  });

  // ─── Persist to localStorage ───
  useEffect(() => {
    localStorage.setItem('pilatesSchedule', JSON.stringify(pilatesSchedule));
  }, [pilatesSchedule]);
  useEffect(() => {
    localStorage.setItem('brunoCashing', JSON.stringify(brunoCashing));
  }, [brunoCashing]);
  useEffect(() => {
    localStorage.setItem('socialSecurity', JSON.stringify(socialSecurity));
  }, [socialSecurity]);
  useEffect(() => {
    localStorage.setItem('expenses', JSON.stringify(expenses));
  }, [expenses]);
  useEffect(() => {
    localStorage.setItem('receivables', JSON.stringify(receivables));
  }, [receivables]);

  // ─── Helpers ───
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

  const updateExpense = (month, index, newAmount) => {
    const updated = { ...expenses };
    updated[month] = [...updated[month]];
    updated[month][index] = { ...updated[month][index], amount: Number(newAmount) || 0 };
    setExpenses(updated);
  };

  const getMonthTotal = (month) => (expenses[month] || []).reduce((s, e) => s + e.amount, 0);
  const pendingBruno = brunoCashing.filter(b => !b.cashed).reduce((s, b) => s + b.totalIncome, 0);

  // ─── Styles ───
  const CSS = `
    * { margin: 0; padding: 0; box-sizing: border-box; }
    body { background: linear-gradient(135deg, #0f0c29 0%, #302b63 50%, #24243e 100%); }
    ::-webkit-scrollbar { width: 4px; height: 4px; }
    ::-webkit-scrollbar-thumb { background: #667eea; border-radius: 4px; }
  `;

  const s = {
    wrap: { maxWidth: 520, margin: '0 auto', background: '#f5f6ff', minHeight: '100vh', fontFamily: "'Segoe UI', 'Inter', system-ui, sans-serif", position: 'relative' },
    header: { background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', color: '#fff', padding: '28px 20px 20px', textAlign: 'center', boxShadow: '0 8px 32px rgba(102,126,234,0.35)' },
    h1: { fontSize: 28, fontWeight: 800, letterSpacing: -0.5 },
    subtitle: { fontSize: 13, opacity: 0.85, marginTop: 4 },
    content: { padding: '16px 16px 110px' },
    card: { background: '#fff', borderRadius: 16, padding: 18, marginBottom: 14, boxShadow: '0 4px 20px rgba(0,0,0,0.06)' },
    cardTitle: { fontSize: 15, fontWeight: 700, color: '#333', marginBottom: 12 },
    statRow: { display: 'flex', gap: 10, marginBottom: 12 },
    stat: (bg) => ({ flex: 1, background: bg, color: '#fff', borderRadius: 14, padding: '16px 14px', textAlign: 'center', boxShadow: `0 4px 16px ${bg}44` }),
    statLabel: { fontSize: 10, fontWeight: 700, textTransform: 'uppercase', opacity: 0.9, letterSpacing: 0.5 },
    statVal: { fontSize: 22, fontWeight: 800, marginTop: 4 },
    badge: (bg) => ({ display: 'inline-block', fontSize: 11, fontWeight: 700, padding: '4px 10px', borderRadius: 20, background: bg, color: '#fff' }),
    btn: (bg) => ({ padding: '10px 16px', border: 'none', borderRadius: 10, background: bg, color: '#fff', fontWeight: 700, cursor: 'pointer', fontSize: 13, transition: 'transform 0.2s', display: 'inline-flex', alignItems: 'center', gap: 6 }),
    btnSm: (bg) => ({ padding: '8px 12px', border: 'none', borderRadius: 8, background: bg, color: '#fff', fontWeight: 600, cursor: 'pointer', fontSize: 12 }),
    input: { width: '100%', padding: '10px 12px', border: '2px solid #e8e8f0', borderRadius: 10, fontSize: 14, outline: 'none', transition: 'border-color 0.2s' },
    label: { fontSize: 11, fontWeight: 700, color: '#667eea', textTransform: 'uppercase', letterSpacing: 0.5, marginBottom: 4, display: 'block' },
    urgentItem: { background: '#fff4f4', borderLeft: '4px solid #ff4757', borderRadius: 10, padding: '10px 14px', marginBottom: 8, fontSize: 13 },
    greenBox: { background: 'linear-gradient(135deg, rgba(17,153,142,0.08), rgba(56,239,125,0.08))', borderLeft: '4px solid #11998e', borderRadius: 10, padding: '12px 14px', marginBottom: 10 },
    purpleBox: { background: 'linear-gradient(135deg, rgba(102,126,234,0.08), rgba(118,75,162,0.08))', borderLeft: '4px solid #667eea', borderRadius: 10, padding: '12px 14px', marginBottom: 10 },
    grid2: { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 },
    grid3: { display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 8 },
    monthBtn: (active) => ({ padding: '8px 14px', border: active ? 'none' : '2px solid #667eea', background: active ? 'linear-gradient(135deg, #667eea, #764ba2)' : '#fff', color: active ? '#fff' : '#667eea', borderRadius: 10, fontWeight: 700, cursor: 'pointer', fontSize: 13, whiteSpace: 'nowrap' }),
    nav: { position: 'fixed', bottom: 0, left: 0, right: 0, maxWidth: 520, margin: '0 auto', background: '#fff', borderTop: '2px solid #f0f0f5', display: 'flex', boxShadow: '0 -4px 20px rgba(0,0,0,0.08)', zIndex: 50 },
    navBtn: (active) => ({ flex: 1, padding: '8px 2px 10px', border: 'none', background: 'none', cursor: 'pointer', borderTop: `3px solid ${active ? '#667eea' : 'transparent'}`, color: active ? '#667eea' : '#aaa', fontWeight: 600, fontSize: 9, transition: 'all 0.3s', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 2 }),
  };

  // ══════════════════════════════════════════
  // TAB 1: DASHBOARD
  // ══════════════════════════════════════════
  const renderDashboard = () => (
    <div>
      {/* Stats Row */}
      <div style={s.statRow}>
        <div style={s.stat('linear-gradient(135deg, #11998e, #38ef7d)')}>
          <div style={s.statLabel}>Monthly Income</div>
          <div style={s.statVal}>€4,500</div>
        </div>
        <div style={s.stat('linear-gradient(135deg, #ee0979, #ff6a00)')}>
          <div style={s.statLabel}>Expenses</div>
          <div style={s.statVal}>€{getMonthTotal('April').toLocaleString()}</div>
        </div>
      </div>
      <div style={s.statRow}>
        <div style={s.stat('linear-gradient(135deg, #667eea, #764ba2)')}>
          <div style={s.statLabel}>Savings</div>
          <div style={s.statVal}>€{(4500 - getMonthTotal('April')).toLocaleString()}</div>
        </div>
        <div style={s.stat('linear-gradient(135deg, #fc4a1a, #f7b733)')}>
          <div style={s.statLabel}>Pending Bruno</div>
          <div style={s.statVal}>€{pendingBruno.toLocaleString()}</div>
        </div>
      </div>

      {/* Urgent Items */}
      <div style={s.card}>
        <div style={{ ...s.cardTitle, color: '#ff4757' }}>🚨 Urgent Items</div>
        <div style={s.urgentItem}><strong>Angelina Vidal:</strong> Shutdown utilities & retrieve deposit</div>
        <div style={s.urgentItem}><strong>JA Payments:</strong> Social security contributions due</div>
        <div style={s.urgentItem}><strong>Alainca Setup:</strong> Company formation — €65k capital</div>
        <div style={s.urgentItem}><strong>Romantic Cloud:</strong> Decision pending on structure</div>
        <div style={s.urgentItem}><strong>€250k Transfer:</strong> Tax implications need review</div>
      </div>

      {/* 3 Businesses */}
      <div style={s.card}>
        <div style={s.cardTitle}>🏢 Businesses</div>
        <div style={s.purpleBox}>
          <div style={{ fontWeight: 700, fontSize: 14 }}>Alainca (Forming)</div>
          <div style={{ fontSize: 12, color: '#666', marginTop: 4 }}>Capital: €65,000 • Carolina handling formation</div>
        </div>
        <div style={s.purpleBox}>
          <div style={{ fontWeight: 700, fontSize: 14 }}>Romantic Cloud (Planning)</div>
          <div style={{ fontSize: 12, color: '#666', marginTop: 4 }}>Structure decision pending • Joint venture</div>
        </div>
        <div style={s.greenBox}>
          <div style={{ fontWeight: 700, fontSize: 14 }}>Keeana Pilates (Active)</div>
          <div style={{ fontSize: 12, color: '#666', marginTop: 4 }}>Teaching with Bruno • €1,000/month</div>
        </div>
      </div>

      {/* Key Numbers */}
      <div style={s.card}>
        <div style={s.cardTitle}>📊 Key Numbers</div>
        <div style={s.grid2}>
          <div style={{ background: '#f0f0ff', borderRadius: 10, padding: 14, textAlign: 'center' }}>
            <div style={{ fontSize: 11, color: '#667eea', fontWeight: 700 }}>ALAINCA CAPITAL</div>
            <div style={{ fontSize: 22, fontWeight: 800, color: '#333', marginTop: 4 }}>€65k</div>
          </div>
          <div style={{ background: '#f0fff4', borderRadius: 10, padding: 14, textAlign: 'center' }}>
            <div style={{ fontSize: 11, color: '#11998e', fontWeight: 700 }}>INCOMING</div>
            <div style={{ fontSize: 22, fontWeight: 800, color: '#333', marginTop: 4 }}>€250k</div>
          </div>
          <div style={{ background: '#fff5f5', borderRadius: 10, padding: 14, textAlign: 'center' }}>
            <div style={{ fontSize: 11, color: '#ee0979', fontWeight: 700 }}>BRUNO PENDING</div>
            <div style={{ fontSize: 22, fontWeight: 800, color: '#333', marginTop: 4 }}>€{pendingBruno.toLocaleString()}</div>
          </div>
          <div style={{ background: '#fff9f0', borderRadius: 10, padding: 14, textAlign: 'center' }}>
            <div style={{ fontSize: 11, color: '#f7b733', fontWeight: 700 }}>TAX RESERVE</div>
            <div style={{ fontSize: 22, fontWeight: 800, color: '#333', marginTop: 4 }}>TBD</div>
          </div>
        </div>
      </div>
    </div>
  );

  // ══════════════════════════════════════════
  // TAB 2: BANK ACCOUNTS
  // ══════════════════════════════════════════
  const bankAccounts = [
    { name: 'HDFC Personal', country: '🇮🇳 India', type: 'Savings', owner: 'You', kyc: 'Active', color: '#667eea' },
    { name: 'ICICI NRI', country: '🇮🇳 India', type: 'NRI Account', owner: 'You', kyc: 'Active', color: '#764ba2' },
    { name: 'Keeana ICICI Personal', country: '🇮🇳 India', type: 'Savings', owner: 'Keeana', kyc: 'Active', color: '#ee0979' },
    { name: 'Keeana ICICI NRI', country: '🇮🇳 India', type: 'NRI Account', owner: 'Keeana', kyc: 'Pending', color: '#ff6a00' },
    { name: 'Your Santander', country: '🇵🇹 Portugal', type: 'Current', owner: 'You', kyc: 'Active', color: '#11998e' },
    { name: 'Keeana Santander', country: '🇵🇹 Portugal', type: 'Current', owner: 'Keeana', kyc: 'Active', color: '#38ef7d' },
  ];

  const renderBankAccounts = () => (
    <div>
      <div style={{ ...s.card, background: 'linear-gradient(135deg, #667eea, #764ba2)', color: '#fff', marginBottom: 16 }}>
        <div style={{ fontSize: 13, opacity: 0.9 }}>Total Accounts</div>
        <div style={{ fontSize: 32, fontWeight: 800 }}>6</div>
        <div style={{ fontSize: 12, opacity: 0.8, marginTop: 4 }}>4 India • 2 Portugal</div>
      </div>
      {bankAccounts.map((acc, i) => (
        <div key={i} style={{ ...s.card, borderLeft: `4px solid ${acc.color}` }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
            <div>
              <div style={{ fontSize: 16, fontWeight: 700 }}>{acc.name}</div>
              <div style={{ fontSize: 12, color: '#888', marginTop: 2 }}>{acc.country} • {acc.type}</div>
              <div style={{ fontSize: 12, color: '#888', marginTop: 2 }}>Owner: <strong>{acc.owner}</strong></div>
            </div>
            <span style={s.badge(acc.kyc === 'Active' ? '#11998e' : '#f7b733')}>
              KYC: {acc.kyc}
            </span>
          </div>
        </div>
      ))}
    </div>
  );

  // ══════════════════════════════════════════
  // TAB 3: EXPENSES
  // ══════════════════════════════════════════
  const renderExpenses = () => {
    const monthExpenses = expenses[selectedMonth] || [];
    const total = monthExpenses.reduce((s, e) => s + e.amount, 0);
    return (
      <div>
        <div style={{ display: 'flex', gap: 8, marginBottom: 16, overflowX: 'auto', paddingBottom: 4 }}>
          {['April','May','June','July'].map(m => (
            <button key={m} onClick={() => setSelectedMonth(m)} style={s.monthBtn(selectedMonth === m)}>{m}</button>
          ))}
        </div>

        <div style={{ ...s.stat('linear-gradient(135deg, #ee0979, #ff6a00)'), marginBottom: 16 }}>
          <div style={s.statLabel}>{selectedMonth} Total Expenses</div>
          <div style={s.statVal}>€{total.toLocaleString()}</div>
        </div>

        <div style={s.card}>
          <div style={s.cardTitle}>📝 {selectedMonth} Breakdown</div>
          {monthExpenses.map((exp, i) => (
            <div key={i} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '10px 0', borderBottom: i < monthExpenses.length - 1 ? '1px solid #f0f0f5' : 'none' }}>
              <div style={{ fontSize: 14, fontWeight: 600, color: '#333', flex: 1 }}>{exp.cat}</div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                <span style={{ fontSize: 14, color: '#888' }}>€</span>
                <input
                  type="number"
                  value={exp.amount}
                  onChange={e => updateExpense(selectedMonth, i, e.target.value)}
                  style={{ width: 80, padding: '6px 10px', border: '2px solid #e8e8f0', borderRadius: 8, fontSize: 14, fontWeight: 700, textAlign: 'right', outline: 'none' }}
                />
              </div>
            </div>
          ))}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '14px 0 0', marginTop: 8, borderTop: '2px solid #667eea' }}>
            <div style={{ fontSize: 16, fontWeight: 800, color: '#667eea' }}>TOTAL</div>
            <div style={{ fontSize: 20, fontWeight: 800, color: '#667eea' }}>€{total.toLocaleString()}</div>
          </div>
        </div>

        <div style={s.greenBox}>
          <div style={{ fontSize: 12, fontWeight: 700, color: '#11998e' }}>Remaining from €4,500</div>
          <div style={{ fontSize: 22, fontWeight: 800, color: '#11998e', marginTop: 4 }}>€{(4500 - total).toLocaleString()}</div>
        </div>
      </div>
    );
  };

  // ══════════════════════════════════════════
  // TAB 4: SOCIAL SECURITY
  // ══════════════════════════════════════════
  const toggleSS = (month, person) => {
    const updated = { ...socialSecurity };
    updated[month] = { ...updated[month], [person]: !updated[month][person] };
    setSocialSecurity(updated);
  };

  const renderSocialSecurity = () => {
    const youPaid = months12.filter(m => socialSecurity[m]?.you).length;
    const keeanaPaid = months12.filter(m => socialSecurity[m]?.keeana).length;
    return (
      <div>
        <div style={s.statRow}>
          <div style={s.stat('linear-gradient(135deg, #667eea, #764ba2)')}>
            <div style={s.statLabel}>You Paid</div>
            <div style={s.statVal}>{youPaid}/12</div>
          </div>
          <div style={s.stat('linear-gradient(135deg, #ee0979, #ff6a00)')}>
            <div style={s.statLabel}>Keeana Paid</div>
            <div style={s.statVal}>{keeanaPaid}/12</div>
          </div>
        </div>

        <div style={s.card}>
          <div style={s.cardTitle}>👤 Your Social Security — 2026</div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 8 }}>
            {months12.map(m => (
              <button key={m} onClick={() => toggleSS(m, 'you')} style={{
                padding: '12px 4px', border: 'none', borderRadius: 10, cursor: 'pointer', fontWeight: 700, fontSize: 12,
                background: socialSecurity[m]?.you ? 'linear-gradient(135deg, #11998e, #38ef7d)' : '#f0f0f5',
                color: socialSecurity[m]?.you ? '#fff' : '#999', transition: 'all 0.3s',
                boxShadow: socialSecurity[m]?.you ? '0 4px 12px rgba(17,153,142,0.3)' : 'none',
              }}>
                <div>{m}</div>
                <div style={{ fontSize: 16, marginTop: 4 }}>{socialSecurity[m]?.you ? '✓' : '○'}</div>
              </button>
            ))}
          </div>
        </div>

        <div style={s.card}>
          <div style={s.cardTitle}>👩 Keeana's Social Security — 2026</div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 8 }}>
            {months12.map(m => (
              <button key={m} onClick={() => toggleSS(m, 'keeana')} style={{
                padding: '12px 4px', border: 'none', borderRadius: 10, cursor: 'pointer', fontWeight: 700, fontSize: 12,
                background: socialSecurity[m]?.keeana ? 'linear-gradient(135deg, #ee0979, #ff6a00)' : '#f0f0f5',
                color: socialSecurity[m]?.keeana ? '#fff' : '#999', transition: 'all 0.3s',
                boxShadow: socialSecurity[m]?.keeana ? '0 4px 12px rgba(238,9,121,0.3)' : 'none',
              }}>
                <div>{m}</div>
                <div style={{ fontSize: 16, marginTop: 4 }}>{socialSecurity[m]?.keeana ? '✓' : '○'}</div>
              </button>
            ))}
          </div>
        </div>
      </div>
    );
  };

  // ══════════════════════════════════════════
  // TAB 5: TAXES
  // ══════════════════════════════════════════
  const taxes = [
    { name: 'IRS (Income Tax)', amount: 5000, due: 'June 2026', status: 'Upcoming', color: '#667eea', icon: '🏛️' },
    { name: 'IES (Company Tax)', amount: 3000, due: 'July 2026', status: 'Upcoming', color: '#764ba2', icon: '🏢' },
    { name: 'Personal Tax', amount: 1500, due: 'August 2026', status: 'Upcoming', color: '#ee0979', icon: '📋' },
    { name: '€250k Transfer Tax', amount: null, due: 'TBD', status: 'Under Review', color: '#f7b733', icon: '💸' },
  ];

  const renderTaxes = () => (
    <div>
      <div style={s.stat('linear-gradient(135deg, #667eea, #764ba2)')}>
        <div style={s.statLabel}>Total Known Tax Liability</div>
        <div style={s.statVal}>€9,500+</div>
        <div style={{ fontSize: 11, opacity: 0.8, marginTop: 4 }}>+ €250k transfer tax TBD</div>
      </div>
      <div style={{ height: 16 }} />
      {taxes.map((tax, i) => (
        <div key={i} style={{ ...s.card, borderLeft: `4px solid ${tax.color}` }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
            <div>
              <div style={{ fontSize: 16, fontWeight: 700 }}>{tax.icon} {tax.name}</div>
              <div style={{ fontSize: 12, color: '#888', marginTop: 4 }}>Due: <strong>{tax.due}</strong></div>
            </div>
            <div style={{ textAlign: 'right' }}>
              <div style={{ fontSize: 20, fontWeight: 800, color: tax.color }}>{tax.amount ? `€${tax.amount.toLocaleString()}` : 'TBD'}</div>
              <span style={s.badge(tax.status === 'Under Review' ? '#f7b733' : '#667eea')}>{tax.status}</span>
            </div>
          </div>
        </div>
      ))}
    </div>
  );

  // ══════════════════════════════════════════
  // TAB 6: PROPERTIES
  // ══════════════════════════════════════════
  const renderProperties = () => (
    <div>
      {/* Margarida Palla */}
      <div style={{ ...s.card, borderLeft: '4px solid #11998e' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
          <div style={{ fontSize: 18, fontWeight: 800 }}>🏠 Margarida Palla</div>
          <span style={s.badge('#11998e')}>Active</span>
        </div>
        <div style={s.greenBox}>
          <div style={{ fontSize: 12, fontWeight: 700, color: '#11998e' }}>Monthly Rent</div>
          <div style={{ fontSize: 24, fontWeight: 800, color: '#11998e' }}>€1,200</div>
        </div>
        <div style={s.cardTitle}>Utilities Status</div>
        {[
          { name: 'Electricity (EDP)', status: 'Active', icon: '⚡' },
          { name: 'Water', status: 'Active', icon: '💧' },
          { name: 'Gas (Galp)', status: 'Active', icon: '🔥' },
          { name: 'Internet (NOS)', status: 'Active', icon: '📶' },
        ].map((u, i) => (
          <div key={i} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '8px 0', borderBottom: i < 3 ? '1px solid #f0f0f5' : 'none' }}>
            <span style={{ fontSize: 14 }}>{u.icon} {u.name}</span>
            <span style={s.badge('#11998e')}>✓ {u.status}</span>
          </div>
        ))}
      </div>

      {/* Angelina Vidal */}
      <div style={{ ...s.card, borderLeft: '4px solid #ff4757' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
          <div style={{ fontSize: 18, fontWeight: 800 }}>🏚️ Angelina Vidal</div>
          <span style={s.badge('#ff4757')}>Closing</span>
        </div>
        <div style={{ ...s.urgentItem, marginBottom: 12 }}>
          <strong>⚠️ Action Required:</strong> Utilities need shutdown & deposit not yet retrieved
        </div>
        <div style={s.cardTitle}>Tasks</div>
        {[
          { task: 'Cancel electricity contract (EDP)', urgent: true },
          { task: 'Cancel water supply', urgent: true },
          { task: 'Cancel gas contract (Galp)', urgent: true },
          { task: 'Cancel internet (NOS)', urgent: true },
          { task: 'Retrieve security deposit', urgent: true },
          { task: 'Final meter readings', urgent: false },
          { task: 'Return keys to landlord', urgent: false },
        ].map((t, i) => (
          <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '8px 0', borderBottom: i < 6 ? '1px solid #f0f0f5' : 'none' }}>
            <span style={{ fontSize: 16 }}>{t.urgent ? '🔴' : '🟡'}</span>
            <span style={{ fontSize: 13, color: t.urgent ? '#ff4757' : '#666', fontWeight: t.urgent ? 600 : 400 }}>{t.task}</span>
          </div>
        ))}
      </div>
    </div>
  );

  // ══════════════════════════════════════════
  // TAB 7: PILATES
  // ══════════════════════════════════════════
  const renderPilates = () => (
    <div>
      <div style={{ ...s.card, background: 'linear-gradient(135deg, #667eea, #764ba2)', color: '#fff', marginBottom: 16 }}>
        <div style={{ fontSize: 13, opacity: 0.9 }}>Keeana's Pilates Teaching</div>
        <div style={{ fontSize: 28, fontWeight: 800, marginTop: 4 }}>Apr — Jul 2026</div>
        <div style={{ fontSize: 12, opacity: 0.8, marginTop: 4 }}>€20.83/hour with Bruno</div>
      </div>

      <div style={{ display: 'flex', gap: 8, marginBottom: 16, overflowX: 'auto', paddingBottom: 4 }}>
        {['April','May','June','July'].map(m => (
          <button key={m} onClick={() => setSelectedMonth(m)} style={s.monthBtn(selectedMonth === m)}>{m}</button>
        ))}
      </div>

      {(() => {
        const sch = pilatesSchedule[selectedMonth];
        if (!sch) return null;
        return (
          <div style={s.card}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
              <div style={{ fontSize: 20, fontWeight: 800 }}>{selectedMonth}</div>
              <button onClick={() => updatePilates(selectedMonth, 'active', !sch.active)} style={s.btnSm(sch.active ? '#11998e' : '#ccc')}>
                {sch.active ? '✓ Active' : '✗ Off'}
              </button>
            </div>

            {sch.active && (
              <>
                <div style={{ marginBottom: 16 }}>
                  <div style={s.label}>Hours / Week</div>
                  <div style={{ display: 'flex', gap: 12, alignItems: 'center', justifyContent: 'center' }}>
                    <button style={s.btn('linear-gradient(135deg, #ff6b6b, #ee5a6f)')} onClick={() => updatePilates(selectedMonth, 'hoursPerWeek', sch.hoursPerWeek - 1)}>−</button>
                    <div style={{ fontSize: 40, fontWeight: 800, color: '#667eea', minWidth: 80, textAlign: 'center' }}>{sch.hoursPerWeek}h</div>
                    <button style={s.btn('linear-gradient(135deg, #11998e, #38ef7d)')} onClick={() => updatePilates(selectedMonth, 'hoursPerWeek', sch.hoursPerWeek + 1)}>+</button>
                  </div>
                </div>

                <div style={{ marginBottom: 16 }}>
                  <div style={s.label}>Classes / Week</div>
                  <div style={{ display: 'flex', gap: 12, alignItems: 'center', justifyContent: 'center' }}>
                    <button style={s.btn('linear-gradient(135deg, #ff6b6b, #ee5a6f)')} onClick={() => updatePilates(selectedMonth, 'classesPerWeek', sch.classesPerWeek - 1)}>−</button>
                    <div style={{ fontSize: 40, fontWeight: 800, color: '#667eea', minWidth: 80, textAlign: 'center' }}>{sch.classesPerWeek}</div>
                    <button style={s.btn('linear-gradient(135deg, #11998e, #38ef7d)')} onClick={() => updatePilates(selectedMonth, 'classesPerWeek', sch.classesPerWeek + 1)}>+</button>
                  </div>
                </div>

                <div style={s.grid2}>
                  <div style={{ background: '#f0f0ff', borderRadius: 12, padding: 14, textAlign: 'center' }}>
                    <div style={{ fontSize: 11, fontWeight: 700, color: '#667eea' }}>TOTAL HOURS</div>
                    <div style={{ fontSize: 24, fontWeight: 800, color: '#333', marginTop: 4 }}>{sch.totalHours}h</div>
                  </div>
                  <div style={{ background: '#f0fff4', borderRadius: 12, padding: 14, textAlign: 'center' }}>
                    <div style={{ fontSize: 11, fontWeight: 700, color: '#11998e' }}>EST. INCOME</div>
                    <div style={{ fontSize: 24, fontWeight: 800, color: '#11998e', marginTop: 4 }}>€{Math.round(sch.totalHours * 20.83)}</div>
                  </div>
                </div>

                <div style={{ marginTop: 14 }}>
                  <div style={s.grid2}>
                    <div>
                      <div style={s.label}>Start Date</div>
                      <input type="date" value={sch.startDate} onChange={e => updatePilates(selectedMonth, 'startDate', e.target.value)} style={s.input} />
                    </div>
                    <div>
                      <div style={s.label}>End Date</div>
                      <input type="date" value={sch.endDate} onChange={e => updatePilates(selectedMonth, 'endDate', e.target.value)} style={s.input} />
                    </div>
                  </div>
                </div>
              </>
            )}
          </div>
        );
      })()}
    </div>
  );

  // ══════════════════════════════════════════
  // TAB 8: BRUNO (INVOICING)
  // ══════════════════════════════════════════
  const renderBruno = () => (
    <div>
      <div style={{ ...s.card, background: 'linear-gradient(135deg, #11998e, #38ef7d)', color: '#fff', marginBottom: 16 }}>
        <div style={{ fontSize: 13, opacity: 0.9 }}>Bruno — Invoicing & Payments</div>
        <div style={{ fontSize: 28, fontWeight: 800, marginTop: 4 }}>€{brunoCashing.reduce((s, b) => s + b.totalIncome, 0).toLocaleString()}</div>
        <div style={{ display: 'flex', gap: 16, marginTop: 8, fontSize: 12 }}>
          <span>Cashed: €{brunoCashing.filter(b => b.cashed).reduce((s, b) => s + b.totalIncome, 0).toLocaleString()}</span>
          <span>Pending: €{pendingBruno.toLocaleString()}</span>
        </div>
      </div>

      {brunoCashing.map(item => (
        <div key={item.id} style={{ ...s.card, borderLeft: `4px solid ${item.cashed ? '#11998e' : item.invoiceSent ? '#667eea' : '#f7b733'}` }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
            <div>
              <div style={{ fontSize: 18, fontWeight: 800 }}>{item.month} 2026</div>
              <div style={{ fontSize: 12, color: '#888' }}>{item.hoursWorked}h × €{item.hourlyRate.toFixed(2)}/h</div>
            </div>
            <span style={s.badge(item.cashed ? '#11998e' : item.invoiceSent ? '#667eea' : '#f7b733')}>
              {item.cashed ? '✓ Cashed' : item.invoiceSent ? '📧 Invoiced' : '⏳ Pending'}
            </span>
          </div>

          <div style={s.greenBox}>
            <div style={{ fontSize: 12, fontWeight: 700, color: '#11998e' }}>Income</div>
            <div style={{ fontSize: 26, fontWeight: 800, color: '#11998e' }}>€{item.totalIncome.toLocaleString()}</div>
          </div>

          <div style={s.grid2}>
            <button
              onClick={() => setBrunoCashing(brunoCashing.map(b => b.id === item.id ? { ...b, invoiceSent: !b.invoiceSent } : b))}
              style={s.btn(item.invoiceSent ? 'linear-gradient(135deg, #667eea, #764ba2)' : '#ddd')}
            >
              <span>{item.invoiceSent ? '✓' : '○'}</span> Invoice {item.invoiceSent ? 'Sent' : 'Send'}
            </button>
            <button
              onClick={() => setBrunoCashing(brunoCashing.map(b => b.id === item.id ? { ...b, cashed: !b.cashed } : b))}
              style={s.btn(item.cashed ? 'linear-gradient(135deg, #11998e, #38ef7d)' : '#ddd')}
            >
              <span>{item.cashed ? '✓' : '○'}</span> {item.cashed ? 'Paid' : 'Mark Paid'}
            </button>
          </div>
        </div>
      ))}
    </div>
  );

  // ══════════════════════════════════════════
  // TAB 9: LAWYERS
  // ══════════════════════════════════════════
  const lawyers = [
    { name: 'Luís', role: 'Business & Personal Law', handles: ['Business contracts & disputes', 'Personal legal matters', 'Property agreements', 'General legal advisory'], icon: '⚖️', color: '#667eea' },
    { name: 'Carolina', role: 'Company Formation', handles: ['Alainca company setup (€65k)', 'Company registration & docs', 'Shareholder agreements', 'Corporate structure'], icon: '🏢', color: '#764ba2' },
    { name: 'Tatiana', role: 'Immigration', handles: ['Visa applications & renewals', 'Residency permits', 'NHR tax status', 'Family reunification'], icon: '🌍', color: '#ee0979' },
    { name: 'Bruno', role: 'Accounting & Tax', handles: ['Monthly bookkeeping', 'Tax returns (IRS/IES)', 'Social security filings', 'Invoice management', 'Keeana pilates invoicing', '€250k transfer tax advice'], icon: '📊', color: '#11998e' },
  ];

  const renderLawyers = () => (
    <div>
      <div style={{ ...s.card, background: 'linear-gradient(135deg, #667eea, #764ba2)', color: '#fff', marginBottom: 16 }}>
        <div style={{ fontSize: 13, opacity: 0.9 }}>Professional Team</div>
        <div style={{ fontSize: 28, fontWeight: 800, marginTop: 4 }}>4 Advisors</div>
        <div style={{ fontSize: 12, opacity: 0.8, marginTop: 4 }}>Legal • Corporate • Immigration • Tax</div>
      </div>
      {lawyers.map((law, i) => (
        <div key={i} style={{ ...s.card, borderLeft: `4px solid ${law.color}` }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 12 }}>
            <div style={{ fontSize: 32 }}>{law.icon}</div>
            <div>
              <div style={{ fontSize: 18, fontWeight: 800 }}>{law.name}</div>
              <div style={{ fontSize: 13, color: law.color, fontWeight: 700 }}>{law.role}</div>
            </div>
          </div>
          <div style={{ fontSize: 13, fontWeight: 700, color: '#333', marginBottom: 8 }}>Handles:</div>
          {law.handles.map((h, j) => (
            <div key={j} style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '5px 0', fontSize: 13, color: '#555' }}>
              <span style={{ width: 6, height: 6, borderRadius: '50%', background: law.color, flexShrink: 0 }} />
              {h}
            </div>
          ))}
        </div>
      ))}
    </div>
  );

  // ══════════════════════════════════════════
  // TAB 10: MONEY OWED (RECEIVABLES)
  // ══════════════════════════════════════════
  const totalOwed = receivables.reduce((sum, r) => sum + r.amount, 0);
  const totalReceived = receivables.reduce((sum, r) => sum + r.amountPaid, 0);
  const totalOutstanding = totalOwed - totalReceived;

  const updateReceivable = (id, field, value) => {
    setReceivables(receivables.map(r => {
      if (r.id !== id) return r;
      const updated = { ...r, [field]: value };
      if (field === 'amountPaid') {
        const paid = Number(value) || 0;
        if (paid >= updated.amount) updated.status = 'Paid';
        else if (paid > 0) updated.status = 'Partially Paid';
        else updated.status = 'Outstanding';
      }
      return updated;
    }));
  };

  const cycleStatus = (id) => {
    const order = ['Outstanding', 'Partially Paid', 'Paid'];
    setReceivables(receivables.map(r => {
      if (r.id !== id) return r;
      const idx = order.indexOf(r.status);
      return { ...r, status: order[(idx + 1) % order.length] };
    }));
  };

  const statusColor = (status) => {
    if (status === 'Paid') return '#11998e';
    if (status === 'Partially Paid') return '#f7b733';
    return '#ee0979';
  };

  const renderMoneyOwed = () => (
    <div>
      {/* Summary Header */}
      <div style={{ ...s.card, background: 'linear-gradient(135deg, #ee0979, #ff6a00)', color: '#fff', marginBottom: 16 }}>
        <div style={{ fontSize: 13, opacity: 0.9 }}>Money Owed to You & Keeana</div>
        <div style={{ fontSize: 32, fontWeight: 800, marginTop: 4 }}>€{totalOwed.toLocaleString()}</div>
      </div>

      {/* Summary Cards */}
      <div style={{ ...s.grid3, marginBottom: 16 }}>
        <div style={{ background: '#fff', borderRadius: 14, padding: 14, textAlign: 'center', boxShadow: '0 4px 16px rgba(0,0,0,0.06)' }}>
          <div style={{ fontSize: 10, fontWeight: 700, color: '#667eea', textTransform: 'uppercase' }}>Total Owed</div>
          <div style={{ fontSize: 20, fontWeight: 800, color: '#333', marginTop: 4 }}>€{totalOwed.toLocaleString()}</div>
        </div>
        <div style={{ background: '#fff', borderRadius: 14, padding: 14, textAlign: 'center', boxShadow: '0 4px 16px rgba(0,0,0,0.06)' }}>
          <div style={{ fontSize: 10, fontWeight: 700, color: '#ee0979', textTransform: 'uppercase' }}>Outstanding</div>
          <div style={{ fontSize: 20, fontWeight: 800, color: '#ee0979', marginTop: 4 }}>€{totalOutstanding.toLocaleString()}</div>
        </div>
        <div style={{ background: '#fff', borderRadius: 14, padding: 14, textAlign: 'center', boxShadow: '0 4px 16px rgba(0,0,0,0.06)' }}>
          <div style={{ fontSize: 10, fontWeight: 700, color: '#11998e', textTransform: 'uppercase' }}>Received</div>
          <div style={{ fontSize: 20, fontWeight: 800, color: '#11998e', marginTop: 4 }}>€{totalReceived.toLocaleString()}</div>
        </div>
      </div>

      {/* Individual Receivables */}
      {receivables.map(item => (
        <div key={item.id} style={{ ...s.card, borderLeft: `4px solid ${statusColor(item.status)}` }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
            <div>
              <div style={{ fontSize: 20, fontWeight: 800 }}>{item.debtor}</div>
              <div style={{ fontSize: 12, color: '#888', marginTop: 2 }}>Borrowed: {item.dateBorrowed}</div>
            </div>
            <button onClick={() => cycleStatus(item.id)} style={{ ...s.badge(statusColor(item.status)), cursor: 'pointer', border: 'none', fontSize: 12, padding: '6px 14px' }}>
              {item.status}
            </button>
          </div>

          <div style={{ ...s.greenBox, borderLeftColor: statusColor(item.status), background: `linear-gradient(135deg, ${statusColor(item.status)}11, ${statusColor(item.status)}08)` }}>
            <div style={{ fontSize: 12, fontWeight: 700, color: statusColor(item.status) }}>Amount Owed</div>
            <div style={{ fontSize: 28, fontWeight: 800, color: statusColor(item.status) }}>€{item.amount.toLocaleString()}</div>
          </div>

          <div style={s.grid2}>
            <div>
              <div style={s.label}>Amount Paid</div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                <span style={{ fontSize: 14, color: '#888' }}>€</span>
                <input
                  type="number"
                  value={item.amountPaid}
                  onChange={e => updateReceivable(item.id, 'amountPaid', Number(e.target.value) || 0)}
                  style={{ ...s.input, fontWeight: 700 }}
                />
              </div>
            </div>
            <div>
              <div style={s.label}>Remaining</div>
              <div style={{ fontSize: 22, fontWeight: 800, color: '#ee0979', marginTop: 10 }}>€{(item.amount - item.amountPaid).toLocaleString()}</div>
            </div>
          </div>

          <div style={{ marginTop: 12 }}>
            <div style={s.label}>Notes</div>
            <input
              type="text"
              value={item.notes}
              onChange={e => updateReceivable(item.id, 'notes', e.target.value)}
              placeholder="Add a note..."
              style={s.input}
            />
          </div>
        </div>
      ))}
    </div>
  );

  // ══════════════════════════════════════════
  // NAVIGATION
  // ══════════════════════════════════════════
  const tabs = [
    { id: 'dashboard', label: 'Home', icon: '📊' },
    { id: 'banks', label: 'Banks', icon: '🏦' },
    { id: 'expenses', label: 'Spend', icon: '💳' },
    { id: 'social', label: 'SS', icon: '🛡️' },
    { id: 'taxes', label: 'Tax', icon: '🏛️' },
    { id: 'properties', label: 'Home', icon: '🏠' },
    { id: 'pilates', label: 'Pilates', icon: '🧘‍♀️' },
    { id: 'bruno', label: 'Bruno', icon: '💰' },
    { id: 'lawyers', label: 'Legal', icon: '⚖️' },
    { id: 'owed', label: 'Owed', icon: '💳' },
  ];

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard': return renderDashboard();
      case 'banks': return renderBankAccounts();
      case 'expenses': return renderExpenses();
      case 'social': return renderSocialSecurity();
      case 'taxes': return renderTaxes();
      case 'properties': return renderProperties();
      case 'pilates': return renderPilates();
      case 'bruno': return renderBruno();
      case 'lawyers': return renderLawyers();
      case 'owed': return renderMoneyOwed();
      default: return renderDashboard();
    }
  };

  return (
    <div style={s.wrap}>
      <style>{CSS}</style>
      <div style={s.header}>
        <div style={s.h1}>Life & Finance</div>
        <div style={s.subtitle}>You & Keeana • Portugal & India</div>
      </div>
      <div style={s.content}>
        {renderContent()}
      </div>
      <div style={s.nav}>
        {tabs.map(tab => (
          <button key={tab.id} onClick={() => setActiveTab(tab.id)} style={s.navBtn(activeTab === tab.id)}>
            <span style={{ fontSize: 18 }}>{tab.icon}</span>
            <span>{tab.label}</span>
          </button>
        ))}
      </div>
    </div>
  );
};

export default App;
