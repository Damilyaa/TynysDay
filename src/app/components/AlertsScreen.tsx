import { Bell, AlertTriangle, Info, CheckCircle, Settings, Wind, Clock } from 'lucide-react';

export function AlertsScreen() {
  const alerts = [
    {
      id: 1,
      type: 'high',
      title: 'High Pollution Alert',
      message: 'PM2.5 levels expected to reach 85 μg/m³ between 4-7 PM today.',
      recommendation: 'Avoid outdoor exercise. Keep windows closed.',
      time: '2 hours ago',
      icon: AlertTriangle,
    },
    {
      id: 2,
      type: 'medium',
      title: 'Moderate Air Quality',
      message: 'Air quality declining in your area due to increased traffic.',
      recommendation: 'Sensitive groups should reduce prolonged outdoor activities.',
      time: '5 hours ago',
      icon: Info,
    },
    {
      id: 3,
      type: 'low',
      title: 'Good Air Quality Tomorrow',
      message: 'Air quality forecast shows improvement for tomorrow morning.',
      recommendation: 'Great time for outdoor activities and exercise.',
      time: '1 day ago',
      icon: CheckCircle,
    },
  ];

  const getAlertStyles = (type: string) => {
    switch (type) {
      case 'high':
        return {
          bg: 'bg-red-50',
          border: 'border-red-200',
          iconBg: 'bg-red-100',
          iconColor: 'text-red-600',
          badge: 'bg-red-500',
        };
      case 'medium':
        return {
          bg: 'bg-yellow-50',
          border: 'border-yellow-200',
          iconBg: 'bg-yellow-100',
          iconColor: 'text-yellow-600',
          badge: 'bg-yellow-500',
        };
      default:
        return {
          bg: 'bg-green-50',
          border: 'border-green-200',
          iconBg: 'bg-green-100',
          iconColor: 'text-green-600',
          badge: 'bg-green-500',
        };
    }
  };

  return (
    <div className="pb-24 bg-gray-50 min-h-screen">
      {/* Header */}
      <div className="bg-white px-6 pt-14 pb-6 shadow-sm">
        <div className="flex items-center justify-between mb-2">
          <h2 className="text-xl text-gray-800">Alerts & Notifications</h2>
          <button className="p-2 hover:bg-gray-100 rounded-full transition-colors">
            <Settings className="w-5 h-5 text-gray-600" />
          </button>
        </div>
        <p className="text-sm text-gray-500">Stay informed about air quality changes</p>
      </div>

      {/* Active Alerts Count */}
      <div className="px-6 py-4">
        <button className="w-full bg-gradient-to-r from-teal-500 to-teal-600 rounded-3xl p-6 text-white shadow-lg hover:shadow-xl transition-all">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm opacity-90 mb-1">Active Alerts</p>
              <p className="text-4xl">2</p>
            </div>
            <div className="w-16 h-16 rounded-full bg-white/20 flex items-center justify-center">
              <Bell className="w-8 h-8" />
            </div>
          </div>
        </button>
      </div>

      {/* Alerts List */}
      <div className="px-6 space-y-4">
        {alerts.map((alert) => {
          const styles = getAlertStyles(alert.type);
          const Icon = alert.icon;

          return (
            <button
              key={alert.id}
              className={`w-full bg-white rounded-3xl p-5 shadow-sm border-2 ${styles.border} hover:shadow-md transition-all text-left`}
            >
              <div className="flex items-start gap-4 mb-4">
                <div className={`w-12 h-12 rounded-2xl ${styles.iconBg} flex items-center justify-center flex-shrink-0`}>
                  <Icon className={`w-6 h-6 ${styles.iconColor}`} />
                </div>
                
                <div className="flex-1">
                  <div className="flex items-start justify-between mb-2">
                    <h3 className="text-gray-800">{alert.title}</h3>
                    <div className={`w-2 h-2 rounded-full ${styles.badge} ${alert.type === 'low' ? 'opacity-0' : ''}`}></div>
                  </div>
                  
                  <p className="text-sm text-gray-600 mb-3">{alert.message}</p>
                  
                  <div className={`${styles.bg} rounded-2xl p-3 mb-3`}>
                    <p className="text-xs text-gray-700">
                      <span className="font-medium">Recommendation: </span>
                      {alert.recommendation}
                    </p>
                  </div>

                  <div className="flex items-center gap-2 text-xs text-gray-400">
                    <Clock className="w-3 h-3" />
                    <span>{alert.time}</span>
                  </div>
                </div>
              </div>
            </button>
          );
        })}
      </div>

      {/* Notification Settings */}
      <div className="px-6 py-6">
        <div className="bg-white rounded-3xl p-5 shadow-sm">
          <h3 className="text-gray-800 mb-4">Notification Preferences</h3>
          
          <div className="space-y-4">
            <button className="w-full flex items-center justify-between hover:bg-gray-50 p-2 rounded-xl transition-colors">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-2xl bg-red-100 flex items-center justify-center">
                  <Wind className="w-5 h-5 text-red-600" />
                </div>
                <div className="text-left">
                  <p className="text-sm text-gray-800">High Risk Alerts</p>
                  <p className="text-xs text-gray-500">Immediate notifications</p>
                </div>
              </div>
              <div className="w-11 h-6 bg-teal-500 rounded-full relative">
                <div className="absolute right-0.5 top-0.5 w-5 h-5 bg-white rounded-full shadow-sm"></div>
              </div>
            </button>

            <button className="w-full flex items-center justify-between hover:bg-gray-50 p-2 rounded-xl transition-colors">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-2xl bg-yellow-100 flex items-center justify-center">
                  <Bell className="w-5 h-5 text-yellow-600" />
                </div>
                <div className="text-left">
                  <p className="text-sm text-gray-800">Daily Summary</p>
                  <p className="text-xs text-gray-500">8:00 AM each day</p>
                </div>
              </div>
              <div className="w-11 h-6 bg-teal-500 rounded-full relative">
                <div className="absolute right-0.5 top-0.5 w-5 h-5 bg-white rounded-full shadow-sm"></div>
              </div>
            </button>

            <button className="w-full flex items-center justify-between hover:bg-gray-50 p-2 rounded-xl transition-colors">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-2xl bg-blue-100 flex items-center justify-center">
                  <Info className="w-5 h-5 text-blue-600" />
                </div>
                <div className="text-left">
                  <p className="text-sm text-gray-800">Weekly Report</p>
                  <p className="text-xs text-gray-500">Sunday evenings</p>
                </div>
              </div>
              <div className="w-11 h-6 bg-gray-200 rounded-full relative">
                <div className="absolute left-0.5 top-0.5 w-5 h-5 bg-white rounded-full shadow-sm"></div>
              </div>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}