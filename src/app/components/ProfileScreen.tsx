import { User, Heart, Watch, Shield, ChevronRight, Activity, Wind, Users } from 'lucide-react';

export function ProfileScreen() {
  return (
    <div className="pb-24 bg-gray-50 min-h-screen">
      {/* Header */}
      <div className="bg-white px-6 pt-14 pb-6 rounded-b-3xl shadow-sm">
        <button className="w-full flex items-center gap-4 mb-4 hover:bg-gray-50 p-2 rounded-2xl transition-colors">
          <div className="w-20 h-20 rounded-full bg-gradient-to-br from-teal-500 to-teal-600 flex items-center justify-center text-white text-2xl shadow-lg">
            JD
          </div>
          <div className="text-left">
            <h2 className="text-xl text-gray-800">TestUser</h2>
            <p className="text-sm text-gray-500">TestUser@gmail.com</p>
          </div>
        </button>
      </div>

      {/* Health Profile */}
      <div className="px-6 py-6 space-y-4">
        <div className="bg-white rounded-3xl p-5 shadow-sm">
          <h3 className="text-gray-800 mb-4 flex items-center gap-2">
            <Heart className="w-5 h-5 text-red-500" />
            Health Profile
          </h3>

          <div className="space-y-3">
            <button className="w-full flex items-center justify-between p-4 bg-gray-50 rounded-2xl hover:bg-gray-100 transition-colors">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-2xl bg-red-100 flex items-center justify-center">
                  <Activity className="w-5 h-5 text-red-600" />
                </div>
                <div className="text-left">
                  <p className="text-sm text-gray-800">Risk Group</p>
                  <p className="text-xs text-gray-500">Asthma, Allergies</p>
                </div>
              </div>
              <ChevronRight className="w-5 h-5 text-gray-400" />
            </button>

            <button className="w-full flex items-center justify-between p-4 bg-gray-50 rounded-2xl hover:bg-gray-100 transition-colors">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-2xl bg-blue-100 flex items-center justify-center">
                  <Users className="w-5 h-5 text-blue-600" />
                </div>
                <div className="text-left">
                  <p className="text-sm text-gray-800">Age Group</p>
                  <p className="text-xs text-gray-500">Adult (25-45)</p>
                </div>
              </div>
              <ChevronRight className="w-5 h-5 text-gray-400" />
            </button>

            <button className="w-full flex items-center justify-between p-4 bg-gray-50 rounded-2xl hover:bg-gray-100 transition-colors">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-2xl bg-purple-100 flex items-center justify-center">
                  <Wind className="w-5 h-5 text-purple-600" />
                </div>
                <div className="text-left">
                  <p className="text-sm text-gray-800">Sensitivity Level</p>
                  <p className="text-xs text-gray-500">High sensitivity to PM2.5</p>
                </div>
              </div>
              <ChevronRight className="w-5 h-5 text-gray-400" />
            </button>
          </div>
        </div>

        {/* Device Integration */}
        <div className="bg-white rounded-3xl p-5 shadow-sm">
          <h3 className="text-gray-800 mb-4 flex items-center gap-2">
            <Watch className="w-5 h-5 text-teal-500" />
            Connected Devices
          </h3>

          <div className="space-y-3">
            <button className="w-full flex items-center justify-between p-4 bg-gradient-to-r from-gray-900 to-gray-700 rounded-2xl text-white hover:opacity-90 transition-opacity">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-2xl bg-white/20 flex items-center justify-center">
                  <Watch className="w-5 h-5" />
                </div>
                <div className="text-left">
                  <p className="text-sm">Apple Watch Series 8</p>
                  <p className="text-xs opacity-75">Connected</p>
                </div>
              </div>
              <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse"></div>
            </button>

            <button className="w-full flex items-center justify-between p-4 border-2 border-dashed border-gray-300 rounded-2xl hover:border-teal-500 hover:bg-teal-50 transition-colors">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-2xl bg-gray-100 flex items-center justify-center">
                  <Activity className="w-5 h-5 text-gray-400" />
                </div>
                <p className="text-sm text-gray-600">Add New Device</p>
              </div>
              <ChevronRight className="w-5 h-5 text-gray-400" />
            </button>
          </div>
        </div>

        {/* Privacy Settings */}
        <div className="bg-white rounded-3xl p-5 shadow-sm border-2 border-teal-200">
          <div className="flex items-start gap-3 mb-4">
            <div className="w-10 h-10 rounded-2xl bg-teal-100 flex items-center justify-center flex-shrink-0">
              <Shield className="w-5 h-5 text-teal-600" />
            </div>
            <div>
              <h3 className="text-gray-800 mb-1">Privacy First</h3>
              <p className="text-xs text-gray-600 leading-relaxed">
                All your health data is encrypted and stored locally. We never share personal information without your consent.
              </p>
            </div>
          </div>

          <div className="space-y-3">
            <button className="w-full flex items-center justify-between p-3 bg-teal-50 rounded-xl hover:bg-teal-100 transition-colors">
              <span className="text-sm text-gray-700">Data Encryption</span>
              <div className="w-11 h-6 bg-teal-500 rounded-full relative">
                <div className="absolute right-0.5 top-0.5 w-5 h-5 bg-white rounded-full shadow-sm"></div>
              </div>
            </button>

            <button className="w-full flex items-center justify-between p-3 bg-teal-50 rounded-xl hover:bg-teal-100 transition-colors">
              <span className="text-sm text-gray-700">Local Storage Only</span>
              <div className="w-11 h-6 bg-teal-500 rounded-full relative">
                <div className="absolute right-0.5 top-0.5 w-5 h-5 bg-white rounded-full shadow-sm"></div>
              </div>
            </button>

            <button className="w-full flex items-center justify-between p-3 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors">
              <span className="text-sm text-gray-700">Anonymous Analytics</span>
              <div className="w-11 h-6 bg-gray-200 rounded-full relative">
                <div className="absolute left-0.5 top-0.5 w-5 h-5 bg-white rounded-full shadow-sm"></div>
              </div>
            </button>
          </div>
        </div>

        {/* Account Settings */}
        <div className="bg-white rounded-3xl p-5 shadow-sm">
          <h3 className="text-gray-800 mb-4">Account Settings</h3>

          <div className="space-y-2">
            <button className="w-full flex items-center justify-between p-3 hover:bg-gray-50 rounded-2xl transition-colors">
              <span className="text-sm text-gray-700">Edit Profile</span>
              <ChevronRight className="w-5 h-5 text-gray-400" />
            </button>

            <button className="w-full flex items-center justify-between p-3 hover:bg-gray-50 rounded-2xl transition-colors">
              <span className="text-sm text-gray-700">Notification Settings</span>
              <ChevronRight className="w-5 h-5 text-gray-400" />
            </button>

            <button className="w-full flex items-center justify-between p-3 hover:bg-gray-50 rounded-2xl transition-colors">
              <span className="text-sm text-gray-700">Data Export</span>
              <ChevronRight className="w-5 h-5 text-gray-400" />
            </button>

            <button className="w-full flex items-center justify-between p-3 hover:bg-gray-50 rounded-2xl transition-colors">
              <span className="text-sm text-red-600">Sign Out</span>
              <ChevronRight className="w-5 h-5 text-red-400" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
