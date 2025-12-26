import { X, Check } from 'lucide-react';
import { useState } from 'react';

interface CalendarModalProps {
  isOpen: boolean;
  onClose: () => void;
  symptomDays: Set<string>;
  onToggleSymptom: (date: string) => void;
}

export function CalendarModal({ isOpen, onClose, symptomDays, onToggleSymptom }: CalendarModalProps) {
  const [currentMonth, setCurrentMonth] = useState(new Date(2024, 11, 26)); // December 2024

  if (!isOpen) return null;

  const getDaysInMonth = (date: Date) => {
    const year = date.getFullYear();
    const month = date.getMonth();
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const daysInMonth = lastDay.getDate();
    const startingDayOfWeek = firstDay.getDay();

    const days = [];
    
    // Add empty cells for days before the month starts
    for (let i = 0; i < startingDayOfWeek; i++) {
      days.push(null);
    }
    
    // Add all days of the month
    for (let day = 1; day <= daysInMonth; day++) {
      days.push(day);
    }
    
    return days;
  };

  const days = getDaysInMonth(currentMonth);
  const monthNames = ['January', 'February', 'March', 'April', 'May', 'June', 
                      'July', 'August', 'September', 'October', 'November', 'December'];

  const handlePrevMonth = () => {
    setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() - 1, 1));
  };

  const handleNextMonth = () => {
    setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1, 1));
  };

  const formatDateKey = (day: number) => {
    const year = currentMonth.getFullYear();
    const month = currentMonth.getMonth();
    return `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
  };

  const isToday = (day: number) => {
    const today = new Date(2024, 11, 26);
    return day === today.getDate() && 
           currentMonth.getMonth() === today.getMonth() && 
           currentMonth.getFullYear() === today.getFullYear();
  };

  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-6">
      <div className="bg-white rounded-3xl max-w-md w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="sticky top-0 bg-white border-b border-gray-200 px-6 py-4 rounded-t-3xl">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl text-gray-800">Symptom Calendar</h2>
            <button 
              onClick={onClose}
              className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center hover:bg-gray-200 transition-colors"
            >
              <X className="w-5 h-5 text-gray-600" />
            </button>
          </div>
          
          {/* Month Navigation */}
          <div className="flex items-center justify-between">
            <button 
              onClick={handlePrevMonth}
              className="px-4 py-2 rounded-xl bg-gray-100 hover:bg-gray-200 transition-colors"
            >
              ←
            </button>
            <h3 className="text-gray-800">
              {monthNames[currentMonth.getMonth()]} {currentMonth.getFullYear()}
            </h3>
            <button 
              onClick={handleNextMonth}
              className="px-4 py-2 rounded-xl bg-gray-100 hover:bg-gray-200 transition-colors"
            >
              →
            </button>
          </div>
        </div>

        {/* Calendar Grid */}
        <div className="p-6">
          {/* Day Labels */}
          <div className="grid grid-cols-7 gap-2 mb-2">
            {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => (
              <div key={day} className="text-center text-xs text-gray-500 font-medium">
                {day}
              </div>
            ))}
          </div>

          {/* Calendar Days */}
          <div className="grid grid-cols-7 gap-2">
            {days.map((day, index) => {
              if (day === null) {
                return <div key={`empty-${index}`} className="aspect-square"></div>;
              }

              const dateKey = formatDateKey(day);
              const hasSymptom = symptomDays.has(dateKey);
              const today = isToday(day);

              return (
                <button
                  key={day}
                  onClick={() => onToggleSymptom(dateKey)}
                  className={`
                    aspect-square rounded-xl flex flex-col items-center justify-center relative transition-all
                    ${today ? 'ring-2 ring-teal-500' : ''}
                    ${hasSymptom ? 'bg-orange-500 text-white hover:bg-orange-600' : 'bg-gray-100 text-gray-800 hover:bg-gray-200'}
                  `}
                >
                  <span className="text-sm">{day}</span>
                  {hasSymptom && (
                    <Check className="w-3 h-3 absolute top-1 right-1" />
                  )}
                </button>
              );
            })}
          </div>

          {/* Legend */}
          <div className="mt-6 space-y-2 bg-gray-50 rounded-2xl p-4">
            <p className="text-xs text-gray-600 mb-3">Legend:</p>
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-xl bg-orange-500"></div>
              <span className="text-xs text-gray-700">Symptom Logged</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-xl ring-2 ring-teal-500 bg-white"></div>
              <span className="text-xs text-gray-700">Today</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
