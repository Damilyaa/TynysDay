import { MapPin, Wind, Activity, AlertCircle, TrendingDown, TrendingUp, Map as MapIcon, Calendar } from 'lucide-react';
import React, { useMemo, useState } from 'react';
import { CalendarModal } from './CalendarModal';

function toISODateKey(d: Date) {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

function startOfDay(d: Date) {
  const x = new Date(d);
  x.setHours(0, 0, 0, 0);
  return x;
}

export function HomeScreen() {
  // ✅ If you want it to always be Jan 31, 2026 (demo mode), keep this:
  // const today = useMemo(() => new Date(2026, 0, 31), []);
  // ✅ If you want real current date, use this instead:
  const today = useMemo(() => new Date(), []);

  const todayIndex = 3; // we’ll center the 7-day strip so index 3 is always "today"
  const [selectedDay, setSelectedDay] = useState(todayIndex);
  const [isCalendarOpen, setIsCalendarOpen] = useState(false);

  const [symptomDays, setSymptomDays] = useState<Set<string>>(
    new Set([
      '2026-01-14',
      '2026-01-15',
      '2026-01-18',
    ])
  );

  // ✅ Build the 7 visible dates dynamically: (today - 3) ... (today + 3)
  const weekDates = useMemo(() => {
    const base = startOfDay(today);
    const start = new Date(base);
    start.setDate(base.getDate() - todayIndex);
    return Array.from({ length: 7 }, (_, i) => {
      const d = new Date(start);
      d.setDate(start.getDate() + i);
      return d;
    });
  }, [today]);

  const toggleSymptom = (dateKey: string) => {
    setSymptomDays(prev => {
      const next = new Set(prev);
      if (next.has(dateKey)) next.delete(dateKey);
      else next.add(dateKey);
      return next;
    });
  };

  const getDayStatus = (index: number) => {
    const dateKey = toISODateKey(weekDates[index]);
    const hasSymptom = symptomDays.has(dateKey);

    // Past days
    if (index < todayIndex && hasSymptom) return 'symptom';

    // Future days (next 3 days after today) = predicted risk
    if (index > todayIndex && index <= todayIndex + 3) return 'risk';

    // Today
    if (index === todayIndex) return 'today';

    return 'normal';
  };

  const riskLevel = 'Medium';
  const riskColor = riskLevel === 'Low' ? 'text-green-600' : riskLevel === 'Medium' ? 'text-yellow-600' : 'text-red-600';
  const riskBg = riskLevel === 'Low' ? 'bg-green-50' : riskLevel === 'Medium' ? 'bg-yellow-50' : 'bg-red-50';
  const riskBorder = riskLevel === 'Low' ? 'border-green-200' : riskLevel === 'Medium' ? 'border-yellow-200' : 'border-red-200';

  return (
    <div className="pb-24 bg-gray-50 min-h-screen">
      {/* Header */}
      <div className="bg-white px-6 pt-14 pb-6 rounded-b-3xl shadow-sm">
        <div className="flex items-center justify-between mb-4">
          <button
            onClick={() => setIsCalendarOpen(true)}
            className="flex items-center gap-2 text-gray-600 hover:bg-gray-100 px-3 py-2 rounded-xl transition-colors"
          >
            <Calendar className="w-5 h-5 text-teal-600" />
            <span className="text-sm">Calendar</span>
          </button>
          <div className="flex items-center gap-2 text-gray-600">
            <MapPin className="w-4 h-4" />
            <span className="text-sm">Astana, KZ</span>
          </div>
        </div>

        {/* ✅ Use real today for the title too */}
        <div className="text-center mb-6">
          <p className="text-gray-800 text-lg">
            {today.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}
          </p>
          <p className="text-xs text-gray-500 mt-1">{today.getFullYear()}</p>
        </div>

        {/* Daily Symptom Checker */}
        <div className="mb-4">
          <p className="text-sm text-gray-600 mb-3">Daily Symptom Log</p>

          <div className="flex gap-2 overflow-x-auto pb-2">
            {weekDates.map((d, index) => {
              const status = getDayStatus(index);
              const isSelected = selectedDay === index;

              let bgClass = 'bg-gray-100 text-gray-600 hover:bg-gray-200';
              let indicator: React.ReactNode = null;

              if (status === 'symptom') {
                bgClass = isSelected
                  ? 'bg-orange-500 text-white shadow-md'
                  : 'bg-orange-100 text-orange-700 hover:bg-orange-200';
                indicator = <div className="absolute top-1 right-1 w-2 h-2 rounded-full bg-orange-500" />;
              } else if (status === 'risk') {
                bgClass = isSelected
                  ? 'bg-red-500 text-white shadow-md'
                  : 'bg-red-100 text-red-700 hover:bg-red-200';
                indicator = <div className="absolute top-1 right-1 w-2 h-2 rounded-full bg-red-500" />;
              } else if (status === 'today') {
                bgClass = isSelected
                  ? 'bg-teal-500 text-white shadow-md'
                  : 'bg-teal-100 text-teal-700 hover:bg-teal-200';
              } else if (status === 'normal') {
                // ✅ normal = green
                bgClass = 'bg-green-100 text-green-700 hover:bg-green-200';
              }

              // Keep your behavior: if selected and normal, show teal
              if (isSelected && status === 'normal') {
                bgClass = 'bg-teal-500 text-white shadow-md';
              }

              return (
                <button
                  key={toISODateKey(d)}
                  onClick={() => setSelectedDay(index)}
                  className={`
                    relative flex-shrink-0 flex flex-col items-center justify-center w-12 h-16 rounded-2xl transition-all
                    ${bgClass}
                  `}
                >
                  {!isSelected && indicator}
                  <span className="text-xs mb-1">{d.toLocaleDateString('en-US', { weekday: 'short' })}</span>
                  <span className="text-sm font-medium">{d.getDate()}</span>
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-4 mt-3 text-xs">
            <div className="flex items-center gap-1">
              <div className="w-3 h-3 rounded-full bg-orange-500" />
              <span className="text-gray-600">Symptom logged</span>
            </div>
            <div className="flex items-center gap-1">
              <div className="w-3 h-3 rounded-full bg-red-500" />
              <span className="text-gray-600">High risk predicted</span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="px-6 py-6 space-y-4">
        {/* AQI Card */}
        <button className="w-full bg-white rounded-3xl p-6 shadow-sm hover:shadow-md transition-all text-left">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-gray-700">Air Quality Index</h3>
            <Wind className="w-5 h-5 text-teal-500" />
          </div>
          
          <div className="text-center mb-6">
            <div className="text-6xl font-light text-gray-800 mb-2">78</div>
            <div className="inline-block px-4 py-1 bg-yellow-100 text-yellow-700 rounded-full text-sm">
              Moderate
            </div>
          </div>

          {/* PM Values */}
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-gray-50 rounded-2xl p-4">
              <div className="flex items-center gap-2 mb-2">
                <div className="w-2 h-2 rounded-full bg-orange-400"></div>
                <span className="text-xs text-gray-500">PM2.5</span>
              </div>
              <p className="text-2xl text-gray-800">32.4</p>
              <p className="text-xs text-gray-500 mt-1">μg/m³</p>
            </div>
            
            <div className="bg-gray-50 rounded-2xl p-4">
              <div className="flex items-center gap-2 mb-2">
                <div className="w-2 h-2 rounded-full bg-yellow-400"></div>
                <span className="text-xs text-gray-500">PM10</span>
              </div>
              <p className="text-2xl text-gray-800">58.7</p>
              <p className="text-xs text-gray-500 mt-1">μg/m³</p>
            </div>
          </div>
        </button>

        {/* ML Risk Assessment */}
        <button className={`w-full bg-white rounded-3xl p-6 shadow-sm border-2 ${riskBorder} hover:shadow-md transition-all text-left`}>
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-gray-700">Respiratory Risk</h3>
            <Activity className={`w-5 h-5 ${riskColor}`} />
          </div>

          <div className={`${riskBg} rounded-2xl p-6 mb-4`}>
            <div className="flex items-center justify-center gap-3 mb-2">
              <AlertCircle className={`w-6 h-6 ${riskColor}`} />
              <span className={`text-3xl ${riskColor}`}>Medium</span>
            </div>
            <p className="text-center text-sm text-gray-600">ML-generated risk score</p>
          </div>

          {/* Risk Factors */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-yellow-100 flex items-center justify-center">
                  <Wind className="w-4 h-4 text-yellow-600" />
                </div>
                <span className="text-sm text-gray-700">Pollution Level</span>
              </div>
              <TrendingUp className="w-4 h-4 text-yellow-600" />
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-green-100 flex items-center justify-center">
                  <Activity className="w-4 h-4 text-green-600" />
                </div>
                <span className="text-sm text-gray-700">Weather Conditions</span>
              </div>
              <TrendingDown className="w-4 h-4 text-green-600" />
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center">
                  <MapPin className="w-4 h-4 text-blue-600" />
                </div>
                <span className="text-sm text-gray-700">Location Activity</span>
              </div>
              <span className="text-xs text-gray-500">Moderate</span>
            </div>
          </div>

          {/* Explanation */}
          <div className="mt-4 pt-4 border-t border-gray-100">
            <p className="text-sm text-gray-600 leading-relaxed">
              Elevated PM2.5 levels detected. Consider limiting outdoor activities during peak traffic hours (7-9 AM).
            </p>
          </div>
        </button>

        {/* Quick Actions */}
        <div className="grid grid-cols-2 gap-4">
          <button className="bg-white rounded-2xl p-4 shadow-sm text-center hover:shadow-md transition-all">
            <div className="w-12 h-12 rounded-full bg-teal-100 mx-auto mb-2 flex items-center justify-center">
              <MapIcon className="w-6 h-6 text-teal-600" />
            </div>
            <p className="text-sm text-gray-700">Find Clean Route</p>
          </button>

          <button className="bg-white rounded-2xl p-4 shadow-sm text-center hover:shadow-md transition-all">
            <div className="w-12 h-12 rounded-full bg-blue-100 mx-auto mb-2 flex items-center justify-center">
              <Activity className="w-6 h-6 text-blue-600" />
            </div>
            <p className="text-sm text-gray-700">Log Symptoms</p>
          </button>
        </div>
      </div>

      <CalendarModal 
        isOpen={isCalendarOpen}
        onClose={() => setIsCalendarOpen(false)}
        symptomDays={symptomDays}
        onToggleSymptom={toggleSymptom}
      />
    </div>
  );
}
