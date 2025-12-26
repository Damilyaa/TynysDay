import { AreaChart, Area, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { TrendingUp, Wind, Cloud, Activity, Calendar } from 'lucide-react';

export function AnalyticsScreen() {
  const hourlyData = [
    { hour: '12a', risk: 25, aqi: 45 },
    { hour: '3a', risk: 20, aqi: 40 },
    { hour: '6a', risk: 35, aqi: 55 },
    { hour: '9a', risk: 65, aqi: 75 },
    { hour: '12p', risk: 55, aqi: 68 },
    { hour: '3p', risk: 70, aqi: 82 },
    { hour: '6p', risk: 85, aqi: 95 },
    { hour: '9p', risk: 45, aqi: 60 },
  ];

  const weeklyData = [
    { day: 'Mon', risk: 45, aqi: 62 },
    { day: 'Tue', risk: 52, aqi: 68 },
    { day: 'Wed', risk: 38, aqi: 55 },
    { day: 'Thu', risk: 65, aqi: 78 },
    { day: 'Fri', risk: 58, aqi: 70 },
    { day: 'Sat', risk: 35, aqi: 50 },
    { day: 'Sun', risk: 40, aqi: 58 },
  ];

  const triggers = [
    {
      id: 1,
      name: 'Air Pollution',
      probability: 78,
      trend: 'up',
      color: 'orange',
      icon: Wind,
    },
    {
      id: 2,
      name: 'Weather Conditions',
      probability: 45,
      trend: 'down',
      color: 'blue',
      icon: Cloud,
    },
    {
      id: 3,
      name: 'Physical Activity',
      probability: 32,
      trend: 'stable',
      color: 'green',
      icon: Activity,
    },
  ];

  return (
    <div className="pb-24 bg-gray-50 min-h-screen">
      {/* Header */}
      <div className="bg-white px-6 pt-14 pb-6 shadow-sm">
        <h2 className="text-xl text-gray-800 mb-2">Risk Analytics</h2>
        <p className="text-sm text-gray-500">AI-powered respiratory health insights</p>
      </div>

      {/* Time Period Selector */}
      <div className="px-6 py-4">
        <div className="flex gap-2 overflow-x-auto pb-2">
          <button className="flex-shrink-0 px-5 py-2 bg-teal-500 text-white rounded-full text-sm shadow-sm hover:bg-teal-600 transition-colors">
            Today
          </button>
          <button className="flex-shrink-0 px-5 py-2 bg-white text-gray-600 rounded-full text-sm hover:bg-gray-50 transition-colors">
            7 Days
          </button>
          <button className="flex-shrink-0 px-5 py-2 bg-white text-gray-600 rounded-full text-sm hover:bg-gray-50 transition-colors">
            30 Days
          </button>
          <button className="flex-shrink-0 px-5 py-2 bg-white text-gray-600 rounded-full text-sm hover:bg-gray-50 transition-colors">
            Custom
          </button>
        </div>
      </div>

      {/* Hourly Risk Timeline */}
      <div className="px-6 mb-6">
        <button className="w-full bg-white rounded-3xl p-5 shadow-sm hover:shadow-md transition-all text-left">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-gray-800">Hourly Risk Timeline</h3>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-teal-500"></div>
              <span className="text-xs text-gray-500">Risk Score</span>
            </div>
          </div>

          <ResponsiveContainer width="100%" height={200}>
            <AreaChart data={hourlyData}>
              <defs>
                <linearGradient id="colorRisk" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#14b8a6" stopOpacity={0.3}/>
                  <stop offset="95%" stopColor="#14b8a6" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis 
                dataKey="hour" 
                tick={{ fontSize: 12, fill: '#9ca3af' }}
                tickLine={false}
              />
              <YAxis 
                tick={{ fontSize: 12, fill: '#9ca3af' }}
                tickLine={false}
                axisLine={false}
              />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: '#fff', 
                  border: 'none', 
                  borderRadius: '12px', 
                  boxShadow: '0 4px 6px rgba(0,0,0,0.1)' 
                }}
              />
              <Area 
                type="monotone" 
                dataKey="risk" 
                stroke="#14b8a6" 
                strokeWidth={3}
                fill="url(#colorRisk)" 
              />
            </AreaChart>
          </ResponsiveContainer>
        </button>
      </div>

      {/* 7-Day Overview */}
      <div className="px-6 mb-6">
        <button className="w-full bg-white rounded-3xl p-5 shadow-sm hover:shadow-md transition-all text-left">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-gray-800">7-Day Overview</h3>
            <Calendar className="w-5 h-5 text-gray-400" />
          </div>

          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={weeklyData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" vertical={false} />
              <XAxis 
                dataKey="day" 
                tick={{ fontSize: 12, fill: '#9ca3af' }}
                tickLine={false}
                axisLine={false}
              />
              <YAxis 
                tick={{ fontSize: 12, fill: '#9ca3af' }}
                tickLine={false}
                axisLine={false}
              />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: '#fff', 
                  border: 'none', 
                  borderRadius: '12px', 
                  boxShadow: '0 4px 6px rgba(0,0,0,0.1)' 
                }}
              />
              <Bar 
                dataKey="risk" 
                fill="#14b8a6" 
                radius={[8, 8, 0, 0]}
                maxBarSize={40}
              />
            </BarChart>
          </ResponsiveContainer>

          <div className="mt-4 p-4 bg-teal-50 rounded-2xl">
            <div className="flex items-center gap-2 mb-1">
              <TrendingUp className="w-4 h-4 text-teal-600" />
              <span className="text-sm text-gray-700">Weekly Insight</span>
            </div>
            <p className="text-xs text-gray-600">
              Risk levels peak during weekday rush hours. Consider adjusting your commute schedule.
            </p>
          </div>
        </button>
      </div>

      {/* AI Trigger Probability */}
      <div className="px-6 mb-6">
        <div className="bg-white rounded-3xl p-5 shadow-sm">
          <h3 className="text-gray-800 mb-4">Explainable AI Triggers</h3>
          <p className="text-xs text-gray-500 mb-4">Key factors contributing to your respiratory risk</p>

          <div className="space-y-4">
            {triggers.map((trigger) => {
              const Icon = trigger.icon;
              const bgColor = trigger.color === 'orange' ? 'bg-orange-50' : trigger.color === 'blue' ? 'bg-blue-50' : 'bg-green-50';
              const iconBg = trigger.color === 'orange' ? 'bg-orange-100' : trigger.color === 'blue' ? 'bg-blue-100' : 'bg-green-100';
              const iconColor = trigger.color === 'orange' ? 'text-orange-600' : trigger.color === 'blue' ? 'text-blue-600' : 'text-green-600';
              const barColor = trigger.color === 'orange' ? 'bg-orange-500' : trigger.color === 'blue' ? 'bg-blue-500' : 'bg-green-500';

              return (
                <div key={trigger.id} className={`${bgColor} rounded-2xl p-4`}>
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-3">
                      <div className={`w-10 h-10 rounded-2xl ${iconBg} flex items-center justify-center`}>
                        <Icon className={`w-5 h-5 ${iconColor}`} />
                      </div>
                      <div>
                        <p className="text-sm text-gray-800">{trigger.name}</p>
                        <p className="text-xs text-gray-500">Impact probability</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-xl text-gray-800">{trigger.probability}%</p>
                    </div>
                  </div>

                  <div className="w-full bg-white rounded-full h-2 overflow-hidden">
                    <div 
                      className={`h-full ${barColor} rounded-full transition-all duration-500`}
                      style={{ width: `${trigger.probability}%` }}
                    ></div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Summary Stats */}
      <div className="px-6 pb-6">
        <div className="grid grid-cols-2 gap-4">
          <button className="bg-white rounded-3xl p-5 shadow-sm hover:shadow-md transition-all text-left">
            <div className="w-12 h-12 rounded-2xl bg-green-100 flex items-center justify-center mb-3">
              <Activity className="w-6 h-6 text-green-600" />
            </div>
            <p className="text-2xl text-gray-800 mb-1">4.2</p>
            <p className="text-xs text-gray-500">Avg Daily Risk</p>
            <p className="text-xs text-green-600 mt-1">↓ 12% vs last week</p>
          </button>

          <button className="bg-white rounded-3xl p-5 shadow-sm hover:shadow-md transition-all text-left">
            <div className="w-12 h-12 rounded-2xl bg-blue-100 flex items-center justify-center mb-3">
              <Wind className="w-6 h-6 text-blue-600" />
            </div>
            <p className="text-2xl text-gray-800 mb-1">68</p>
            <p className="text-xs text-gray-500">Avg AQI</p>
            <p className="text-xs text-blue-600 mt-1">Moderate</p>
          </button>
        </div>
      </div>
    </div>
  );
}