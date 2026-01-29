import { Home, Map as MapIcon, BarChart3, Bell, User } from 'lucide-react';

interface BottomNavProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
}

export function BottomNav({ activeTab, onTabChange }: BottomNavProps) {
  const tabs = [
    { id: 'map', icon: MapIcon, label: 'Map' },
    { id: 'analytics', icon: BarChart3, label: 'Analytics' },
    { id: 'home', icon: Home, label: 'Home' },
    { id: 'alerts', icon: Bell, label: 'Alerts' },
    { id: 'profile', icon: User, label: 'Profile' },
  ];

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 safe-area-bottom">
      <div className="max-w-lg mx-auto">
        <div className="grid grid-cols-5 h-20">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            const isCenter = tab.id === 'home';
            
            return (
              <button
                key={tab.id}
                style={{cursor: "pointer"}}
                onClick={() => onTabChange(tab.id)}
                className={`
                  flex flex-col items-center justify-center gap-1 transition-colors
                  ${isActive ? 'text-teal-600' : 'text-gray-400'}
                  ${isCenter ? 'relative' : ''}
                `}
              >
                {isCenter ? (
                  <div className={`
                    absolute -top-6 w-16 h-16 rounded-full flex items-center justify-center
                    ${isActive ? 'bg-teal-600' : 'bg-teal-500'} shadow-lg
                  `}>
                    <Icon className="w-7 h-7 text-white" strokeWidth={2} />
                  </div>
                ) : (
                  <>
                    <Icon className="w-6 h-6" strokeWidth={isActive ? 2.5 : 2} />
                    <span className="text-xs">{tab.label}</span>
                  </>
                )}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}