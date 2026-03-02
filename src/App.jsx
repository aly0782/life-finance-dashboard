import React, { useState, useEffect } from 'react';
import { Plus, Minus, Trash2, Calendar, Check, X } from 'lucide-react';

const FinanceDashboard = () => {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [selectedMonth, setSelectedMonth] = useState('April');

  const [config] = useState({
    appTitle: 'Life & Finance',
    appSubtitle: 'You & Keeana • Portugal & India',
    months: ['April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December']
  });

  const [pilatesSchedule, setPilatesSchedule] = useState(() => {
    const saved = localStorage.getItem('pilatesSchedule');
    return saved ? JSON.parse(saved) : {
      April: { active: true, hoursPerWeek: 12, classesPerWeek: 6, totalHours: 48, startDate: '2026-04-01', endDate: '2026-04-30' },
      May: { active: true, hoursPerWeek: 12, classesPerWeek: 6, totalHours: 48, startDate: '2026-05-01', endDate: '2026-05-31' },
      June: { active: true, hoursPerWeek: 12, classesPerWeek: 6, totalHours: 48, startDate: '2026-06-01', endDate: '2026-06-30' },
      July: { active: true, hoursPerWeek: 12, classesPerWeek: 6, totalHours: 48, startDate: '2026-07-01', endDate: '2026-07-31' },
      August: { active: false, hoursPerWeek: 0, classesPerWeek: 0, totalHours: 0 },
      September: { active: true, hoursPerWeek: 12, classesPerWeek: 6, totalHours: 48, startDate: '2026-09-01', endDate: '2026-09-30' },
    };
  });

  const [brunoCashing, setBrunoCashing] = useState(() => {
    const saved = localStorage.getItem('brunoCashing');
    return saved ? JSON.parse(saved) : [
      { id: 1, month: 'April', hoursWorked: 48, hourlyRate: 20.83, totalIncome: 1000, status: 'Pending', invoiceSent: false, cashed: false, date: '2026-04-30' },
      { id: 2, month: 'May', hoursWorked: 48, hourlyRate: 20.83, totalIncome: 1000, status: 'Pending', invoiceSent: false, cashed: false, date: '2026-05-31' },
      { id: 3, month: 'June', hoursWorked: 48, hourlyRate: 20.83, totalIncome: 1000, status: 'Pending', invoiceSent: false, cashed: false, date: '2026-06-30' },
    ];
  });

  useEffect(() => {
    localStorage.setItem('pilatesSchedule', JSON.stringify(pilatesSchedule));
    localStorage.setItem('brunoCashing', JSON.stringify(brunoCashing));
  }, [pilatesSchedule, brunoCashing]);

  const updatePilatesSchedule = (month, field, value) => {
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

    const startDate = new Date(schedule.startDate);
    const endDate = new Date(schedule.endDate);
    
    const startISO = startDate.toISOString().split('T')[0].replace(/-/g, '');
    const endISO = new Date(endDate.getTime() + 86400000).toISOString().split('T')[0].replace(/-/g, '');

    const event = {
      title: `Keeana - Pilates Teaching (${schedule.hoursPerWeek}h/week)`,
      description: `${schedule.hoursPerWeek} hours per week, ${schedule.classesPerWeek} classes. Total: ${schedule.totalHours} hours`,
    };

    const googleCalendarUrl = `https://calendar.google.com/calendar/r/eventedit?text=${encodeURIComponent(event.title)}&dates=${startISO}/${endISO}&details=${encodeURIComponent(event.description)}`;
    window.open(googleCalendarUrl, '_blank');
  };

  const renderDashboard = () => (
    <div className="space-y-6 pb-28">
      <div className="grid grid-cols-3 gap-3">
        <div className="bg-emerald-600 text-white rounded-lg p-4">
          <p className="text-xs text-emerald-100 uppercase font-bold mb-1">Monthly Income</p>
          <p className="text-2xl font-bold">€4,500</p>
        </div>
        <div className="bg-purple-600 text-white rounded-lg p-4">
          <p className="text-xs text-purple-100 uppercase font-bold mb-1">Keeana Hours</p>
          <p className="text-2xl font-bold">{pilatesSchedule[selectedMonth]?.hoursPerWeek || 0}h/w</p>
        </div>
        <div className="bg-blue-600 text-white rounded-lg p-4">
          <p className="text-xs text-blue-100 uppercase font-bold mb-1">Pending Cash</p>
          <p className="text-2xl font-bold">€{brunoCashing.filter(b => !b.cashed).reduce((sum, b) => sum + b.totalIncome, 0)}</p>
        </div>
      </div>

      <div className="bg-purple-50 border-l-4 border-purple-500 p-4 rounded">
        <h4 className="font-bold text-purple-900 mb-2">Keeana's Pilates Teaching</h4>
        {Object.entries(pilatesSchedule).map(([month, schedule]) => 
          schedule.active ? (
            <div key={month} className="text-sm text-purple-800 mb-1">
              <strong>{month}:</strong> {schedule.hoursPerWeek}h/week ({schedule.totalHours}h total) = ~€{Math.round(schedule.totalHours * 20.83)}
            </div>
          ) : null
        )}
      </div>

      <div className="bg-blue-50 border-l-4 border-blue-500 p-4 rounded">
        <h4 className="font-bold text-blue-900 mb-2">Pending Bruno Payments</h4>
        {brunoCashing.filter(b => !b.cashed).map(item => (
          <div key={item.id} className="text-sm text-blue-800 mb-1">
            <strong>{item.month}:</strong> €{item.totalIncome} {item.invoiceSent ? '(Invoice Sent)' : '(Pending Invoice)'}
          </div>
        ))}
      </div>
    </div>
  );

  const renderPilatesTracker = () => (
    <div className="space-y-6 pb-28">
      <div className="bg-purple-50 border-l-4 border-purple-500 p-4 rounded">
        <h3 className="font-bold text-purple-900 mb-2">Keeana's Pilates Teaching</h3>
        <p className="text-sm text-purple-800">Track teaching schedule, hours, and invoicing with Bruno</p>
      </div>

      {config.months.map(month => {
        const schedule = pilatesSchedule[month];
        if (!schedule) return null;

        return (
          <div key={month} className={`rounded-lg overflow-hidden ${schedule.active ? 'border-2 border-purple-500 bg-white' : 'border-2 border-gray-300 bg-gray-50'}`}>
            <div className={`p-4 ${schedule.active ? 'bg-purple-600 text-white' : 'bg-gray-400 text-white'}`}>
              <div className="flex justify-between items-center">
                <h3 className="font-bold text-lg">{month}</h3>
                <button
                  onClick={() => updatePilatesSchedule(month, 'active', !schedule.active)}
                  className={`px-3 py-1 rounded font-bold text-sm ${schedule.active ? 'bg-green-500' : 'bg-gray-500'}`}
                >
                  {schedule.active ? '✓ Active' : '✗ Inactive'}
                </button>
              </div>
            </div>

            {schedule.active && (
              <div className="p-4 space-y-4">
                <div className="space-y-2">
                  <p className="text-sm font-bold text-gray-600 uppercase">Hours Per Week</p>
                  <div className="flex items-center justify-between bg-blue-50 p-3 rounded border border-blue-200">
                    <button
                      onClick={() => updatePilatesSchedule(month, 'hoursPerWeek', schedule.hoursPerWeek - 1)}
                      className="bg-red-600 text-white px-3 py-2 rounded font-bold hover:bg-red-700"
                    >
                      <Minus size={18} />
                    </button>
                    <span className="text-3xl font-bold text-blue-900">{schedule.hoursPerWeek}h</span>
                    <button
                      onClick={() => updatePilatesSchedule(month, 'hoursPerWeek', schedule.hoursPerWeek + 1)}
                      className="bg-green-600 text-white px-3 py-2 rounded font-bold hover:bg-green-700"
                    >
                      <Plus size={18} />
                    </button>
                  </div>
                </div>

                <div className="space-y-2">
                  <p className="text-sm font-bold text-gray-600 uppercase">Classes Per Week</p>
                  <div className="flex items-center justify-between bg-blue-50 p-3 rounded border border-blue-200">
                    <button
                      onClick={() => updatePilatesSchedule(month, 'classesPerWeek', schedule.classesPerWeek - 1)}
                      className="bg-red-600 text-white px-3 py-2 rounded font-bold hover:bg-red-700"
                    >
                      <Minus size={18} />
                    </button>
                    <span className="text-3xl font-bold text-blue-900">{schedule.classesPerWeek}</span>
                    <button
                      onClick={() => updatePilatesSchedule(month, 'classesPerWeek', schedule.classesPerWeek + 1)}
                      className="bg-green-600 text-white px-3 py-2 rounded font-bold hover:bg-green-700"
                    >
                      <Plus size={18} />
                    </button>
                  </div>
                </div>

                <div className="bg-purple-50 p-3 rounded border border-purple-200">
                  <p className="text-sm font-bold text-purple-600 uppercase mb-1">Total Hours for {month}</p>
                  <p className="text-2xl font-bold text-purple-900">{schedule.totalHours} hours</p>
                </div>

                <div className="bg-green-50 p-3 rounded border border-green-200">
                  <p className="text-sm font-bold text-green-600 uppercase mb-1">Estimated Income</p>
                  <p className="text-2xl font-bold text-green-900">€{Math.round(schedule.totalHours * 20.83)}</p>
                  <p className="text-xs text-green-700 mt-1">~€20.83/hour</p>
                </div>

                <button
                  onClick={() => addToGoogleCalendar(month)}
                  className="w-full bg-blue-600 text-white py-3 rounded font-bold flex items-center justify-center gap-2 hover:bg-blue-700"
                >
                  <Calendar size={18} /> Add to Google Calendar
                </button>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <p className="text-xs text-gray-600 font-bold uppercase mb-1">Start Date</p>
                    <input
                      type="date"
                      value={schedule.startDate}
                      onChange={e => updatePilatesSchedule(month, 'startDate', e.target.value)}
                      className="w-full border border-gray-300 rounded px-2 py-1 text-sm"
                    />
                  </div>
                  <div>
                    <p className="text-xs text-gray-600 font-bold uppercase mb-1">End Date</p>
                    <input
                      type="date"
                      value={schedule.endDate}
                      onChange={e => updatePilatesSchedule(month, 'endDate', e.target.value)}
                      className="w-full border border-gray-300 rounded px-2 py-1 text-sm"
                    />
                  </div>
                </div>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );

  const renderBrunoCashing = () => (
    <div className="space-y-6 pb-28">
      <div className="bg-green-50 border-l-4 border-green-500 p-4 rounded">
        <h3 className="font-bold text-green-900 mb-2">Invoicing & Cashing with Bruno</h3>
        <p className="text-sm text-green-800">Track monthly invoices and payments from Keeana's Pilates teaching</p>
      </div>

      <div className="space-y-4">
        {brunoCashing.map(item => (
          <div key={item.id} className="bg-white rounded-lg border-2 border-gray-200 overflow-hidden">
            <div className={`p-4 ${item.cashed ? 'bg-green-600' : item.invoiceSent ? 'bg-blue-600' : 'bg-yellow-600'} text-white`}>
              <div className="flex justify-between items-center">
                <h3 className="font-bold text-lg">{item.month} 2026</h3>
                <span className="text-sm font-bold">
                  {item.cashed ? '✓ CASHED' : item.invoiceSent ? '📧 Invoice Sent' : '⏳ Pending'}
                </span>
              </div>
            </div>

            <div className="p-4 space-y-3">
              <div>
                <p className="text-sm font-bold text-gray-600 uppercase mb-1">Hours Worked</p>
                <p className="text-2xl font-bold text-gray-900">{item.hoursWorked}h</p>
              </div>

              <div className="bg-green-50 p-3 rounded border border-green-200">
                <p className="text-sm font-bold text-green-600 uppercase mb-1">Total Income</p>
                <p className="text-3xl font-bold text-green-900">€{item.totalIncome}</p>
                <p className="text-xs text-green-700 mt-1">€{item.hourlyRate.toFixed(2)}/hour × {item.hoursWorked}h</p>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <button
                  onClick={() => {
                    const updated = brunoCashing.map(b => b.id === item.id ? { ...b, invoiceSent: !b.invoiceSent } : b);
                    setBrunoCashing(updated);
                  }}
                  className={`py-2 rounded font-bold text-white flex items-center justify-center gap-1 ${
                    item.invoiceSent ? 'bg-blue-600 hover:bg-blue-700' : 'bg-gray-400 hover:bg-gray-500'
                  }`}
                >
                  {item.invoiceSent ? <Check size={16} /> : <X size={16} />} Invoice Sent
                </button>
                <button
                  onClick={() => {
                    const updated = brunoCashing.map(b => b.id === item.id ? { ...b, cashed: !b.cashed } : b);
                    setBrunoCashing(updated);
                  }}
                  className={`py-2 rounded font-bold text-white flex items-center justify-center gap-1 ${
                    item.cashed ? 'bg-green-600 hover:bg-green-700' : 'bg-gray-400 hover:bg-gray-500'
                  }`}
                >
                  {item.cashed ? <Check size={16} /> : <X size={16} />} Payment Received
                </button>
              </div>

              <div>
                <p className="text-xs text-gray-600 font-bold uppercase mb-1">Due/Paid Date</p>
                <input
                  type="date"
                  value={item.date}
                  onChange={e => {
                    const updated = brunoCashing.map(b => b.id === item.id ? { ...b, date: e.target.value } : b);
                    setBrunoCashing(updated);
                  }}
                  className="w-full border border-gray-300 rounded px-2 py-1 text-sm"
                />
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="bg-blue-50 p-4 rounded border border-blue-200">
        <p className="font-bold text-blue-900 mb-2">Summary</p>
        <div className="space-y-1 text-sm text-blue-800">
          <p>Total Pending: €{brunoCashing.filter(b => !b.cashed).reduce((sum, b) => sum + b.totalIncome, 0)}</p>
          <p>Total Invoiced: €{brunoCashing.filter(b => b.invoiceSent && !b.cashed).reduce((sum, b) => sum + b.totalIncome, 0)}</p>
          <p>Total Cashed: €{brunoCashing.filter(b => b.cashed).reduce((sum, b) => sum + b.totalIncome, 0)}</p>
        </div>
      </div>
    </div>
  );

  const tabs = [
    { id: 'dashboard', label: 'Dashboard', icon: '📊' },
    { id: 'pilates', label: 'Pilates', icon: '🧘‍♀️' },
    { id: 'bruno', label: 'Bruno', icon: '💰' },
  ];

  return (
    <div className="bg-gray-50 min-h-screen text-gray-900">
      <div className="bg-gradient-to-r from-gray-900 to-gray-800 text-white sticky top-0 z-40">
        <div className="max-w-lg mx-auto px-4 py-4">
          <h1 className="text-2xl font-bold">{config.appTitle}</h1>
          <p className="text-gray-300 text-sm">{config.appSubtitle}</p>
        </div>
      </div>

      <div className="max-w-lg mx-auto px-4 py-4">
        {activeTab === 'dashboard' && renderDashboard()}
        {activeTab === 'pilates' && renderPilatesTracker()}
        {activeTab === 'bruno' && renderBrunoCashing()}
      </div>

      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 max-w-lg mx-auto">
        <div className="flex justify-around">
          {tabs.map(tab => (
            <button key={tab.id} onClick={() => setActiveTab(tab.id)} className={`flex-1 py-3 text-center transition-colors ${activeTab === tab.id ? 'text-gray-900 border-t-2 border-gray-900' : 'text-gray-500'}`}>
              <div className="text-lg">{tab.icon}</div>
              <div className="text-xs font-bold mt-0.5">{tab.label}</div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default FinanceDashboard;
