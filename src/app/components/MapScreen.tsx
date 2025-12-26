import { Navigation, Clock, TrendingDown, Wind, MapPin } from 'lucide-react';

export function MapScreen() {
  const routes = [
    {
      id: 1,
      name: 'Clean Air Route',
      distance: '3.8 km',
      duration: '18 min',
      exposure: '-42%',
      pm25: '18.2',
      color: 'green',
      recommended: true,
    },
    {
      id: 2,
      name: 'Fastest Route',
      distance: '3.2 km',
      duration: '12 min',
      exposure: '-12%',
      pm25: '35.6',
      color: 'yellow',
      recommended: false,
    },
    {
      id: 3,
      name: 'Shortest Route',
      distance: '2.9 km',
      duration: '14 min',
      exposure: '+8%',
      pm25: '48.3',
      color: 'red',
      recommended: false,
    },
  ];

  return (
    <div className="pb-24 bg-gray-50 min-h-screen">
      {/* Header */}
      <div className="bg-white px-6 pt-14 pb-4 shadow-sm">
        <h2 className="text-xl text-gray-800 mb-2">Route Recommendations</h2>
        <p className="text-sm text-gray-500">Find the cleanest air route to your destination</p>
      </div>

      {/* Map Placeholder */}
      <button className="relative h-80 bg-gradient-to-br from-teal-100 to-blue-100 w-full hover:opacity-95 transition-opacity">
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center">
            <MapPin className="w-16 h-16 text-teal-600 mx-auto mb-2 opacity-40" />
            <p className="text-sm text-gray-600">Interactive Map View</p>
            <p className="text-xs text-gray-500">Route visualization with air quality overlay</p>
          </div>
        </div>

        {/* Destination Markers */}
        <div className="absolute top-8 left-8 w-10 h-10 rounded-full bg-teal-600 border-4 border-white shadow-lg flex items-center justify-center">
          <div className="w-3 h-3 rounded-full bg-white"></div>
        </div>
        <div className="absolute bottom-12 right-12 w-10 h-10 rounded-full bg-red-500 border-4 border-white shadow-lg flex items-center justify-center">
          <div className="w-3 h-3 rounded-full bg-white"></div>
        </div>

        {/* Route Lines Visual */}
        <svg className="absolute inset-0 w-full h-full opacity-50 pointer-events-none">
          <path d="M 60 100 Q 200 80, 280 200" stroke="#10b981" strokeWidth="3" fill="none" strokeDasharray="5,5" />
          <path d="M 60 100 Q 180 150, 280 200" stroke="#eab308" strokeWidth="3" fill="none" strokeDasharray="5,5" />
          <path d="M 60 100 Q 160 180, 280 200" stroke="#ef4444" strokeWidth="3" fill="none" strokeDasharray="5,5" />
        </svg>
      </button>

      {/* Route Cards */}
      <div className="px-6 py-6 space-y-4">
        {routes.map((route) => {
          const borderColor = route.color === 'green' ? 'border-green-500' : route.color === 'yellow' ? 'border-yellow-500' : 'border-red-500';
          const bgColor = route.color === 'green' ? 'bg-green-50' : route.color === 'yellow' ? 'bg-yellow-50' : 'bg-red-50';
          const textColor = route.color === 'green' ? 'text-green-700' : route.color === 'yellow' ? 'text-yellow-700' : 'text-red-700';
          const iconColor = route.color === 'green' ? 'text-green-600' : route.color === 'yellow' ? 'text-yellow-600' : 'text-red-600';

          return (
            <button
              key={route.id}
              className={`w-full bg-white rounded-3xl p-5 shadow-sm border-2 ${route.recommended ? borderColor : 'border-gray-200'} transition-all hover:shadow-md text-left`}
            >
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h3 className="text-gray-800 mb-1">{route.name}</h3>
                  {route.recommended && (
                    <span className="inline-block px-3 py-1 bg-green-100 text-green-700 rounded-full text-xs">
                      Recommended
                    </span>
                  )}
                </div>
                <Navigation className={`w-5 h-5 ${iconColor}`} />
              </div>

              <div className="grid grid-cols-3 gap-3 mb-4">
                <div className="text-center">
                  <div className="flex items-center justify-center gap-1 mb-1">
                    <MapPin className="w-3 h-3 text-gray-400" />
                    <span className="text-xs text-gray-500">Distance</span>
                  </div>
                  <p className="text-sm text-gray-800">{route.distance}</p>
                </div>

                <div className="text-center">
                  <div className="flex items-center justify-center gap-1 mb-1">
                    <Clock className="w-3 h-3 text-gray-400" />
                    <span className="text-xs text-gray-500">Duration</span>
                  </div>
                  <p className="text-sm text-gray-800">{route.duration}</p>
                </div>

                <div className="text-center">
                  <div className="flex items-center justify-center gap-1 mb-1">
                    <Wind className="w-3 h-3 text-gray-400" />
                    <span className="text-xs text-gray-500">PM2.5</span>
                  </div>
                  <p className="text-sm text-gray-800">{route.pm25}</p>
                </div>
              </div>

              <div className={`${bgColor} rounded-2xl p-4 flex items-center justify-between`}>
                <div className="flex items-center gap-2">
                  <TrendingDown className={`w-5 h-5 ${textColor}`} />
                  <span className="text-sm text-gray-700">Exposure Reduction</span>
                </div>
                <span className={`text-xl ${textColor}`}>{route.exposure}</span>
              </div>
            </button>
          );
        })}
      </div>

      {/* Bottom Action */}
      <div className="px-6 pb-6">
        <button className="w-full bg-teal-600 text-white py-4 rounded-2xl shadow-lg hover:bg-teal-700 transition-colors">
          Start Navigation
        </button>
      </div>
    </div>
  );
}