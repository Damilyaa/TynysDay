import React, { useMemo, useState } from "react";
import {
  Bell,
  AlertTriangle,
  Info,
  CheckCircle,
  Settings,
  Wind,
  Clock,
  X,
} from "lucide-react";

type AlertType = "high" | "medium" | "low";

type AlertItem = {
  id: number;
  type: AlertType;
  title: string;
  message: string;
  recommendation: string;
  time: string;
  icon: React.ElementType;
};

export function AlertsScreen() {
  const alerts: AlertItem[] = [
    {
      id: 1,
      type: "high",
      title: "High Pollution Alert",
      message: "PM2.5 levels expected to reach 85 μg/m³ between 4-7 PM today.",
      recommendation: "Avoid outdoor exercise. Keep windows closed.",
      time: "2 hours ago",
      icon: AlertTriangle,
    },
    {
      id: 2,
      type: "medium",
      title: "Moderate Air Quality",
      message: "Air quality declining in your area due to increased traffic.",
      recommendation:
        "Sensitive groups should reduce prolonged outdoor activities.",
      time: "5 hours ago",
      icon: Info,
    },
    {
      id: 3,
      type: "low",
      title: "Good Air Quality Tomorrow",
      message: "Air quality forecast shows improvement for tomorrow morning.",
      recommendation: "Great time for outdoor activities and exercise.",
      time: "1 day ago",
      icon: CheckCircle,
    },
  ];

  const activeAlertsCount = useMemo(
    () => alerts.filter((a) => a.type !== "low").length,
    [alerts]
  );

  // ✅ Hooks MUST be inside the component
  const [notifications, setNotifications] = useState({
    highRisk: true,
    dailySummary: true,
    weeklyReport: false,
  });

  const toggleNotification = (key: keyof typeof notifications) => {
    setNotifications((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));
  };

  const [isOpen, setIsOpen] = useState(false);
  const [selectedAlert, setSelectedAlert] = useState<AlertItem | null>(null);

  const openAlertPopup = (alert: AlertItem) => {
    setSelectedAlert(alert);
    setIsOpen(true);
  };

  const openActiveAlertsPopup = () => {
    const latestActive = alerts.find((a) => a.type !== "low") ?? alerts[0];

    setSelectedAlert({
      ...latestActive,
      title: `Active Alerts (${activeAlertsCount})`,
      message:
        activeAlertsCount === 0
          ? "No active alerts right now."
          : `You have ${activeAlertsCount} active alert(s). Tap an alert card for full details.`,
      recommendation: "Check alerts list below for details.",
    });

    setIsOpen(true);
  };

  const closePopup = () => {
    setIsOpen(false);
    setTimeout(() => setSelectedAlert(null), 150);
  };

  const getAlertStyles = (type: AlertType) => {
    switch (type) {
      case "high":
        return {
          bg: "bg-red-50",
          border: "border-red-200",
          iconBg: "bg-red-100",
          iconColor: "text-red-600",
          badge: "bg-red-500",
          pill: "bg-red-100 text-red-700",
        };
      case "medium":
        return {
          bg: "bg-yellow-50",
          border: "border-yellow-200",
          iconBg: "bg-yellow-100",
          iconColor: "text-yellow-600",
          badge: "bg-yellow-500",
          pill: "bg-yellow-100 text-yellow-800",
        };
      default:
        return {
          bg: "bg-green-50",
          border: "border-green-200",
          iconBg: "bg-green-100",
          iconColor: "text-green-600",
          badge: "bg-green-500",
          pill: "bg-green-100 text-green-700",
        };
    }
  };

  const ModalIcon = selectedAlert?.icon ?? Info;
  const modalStyles = getAlertStyles(selectedAlert?.type ?? "low");

  // Small helper to render consistent toggle UI
  const Toggle = ({ on }: { on: boolean }) => (
    <div
      className={`w-11 h-6 rounded-full relative transition-colors ${
        on ? "bg-teal-500" : "bg-gray-200"
      }`}
    >
      <div
        className={`absolute top-0.5 w-5 h-5 bg-white rounded-full shadow-sm transition-all ${
          on ? "right-0.5" : "left-0.5"
        }`}
      />
    </div>
  );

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
        <p className="text-sm text-gray-500">
          Stay informed about air quality changes
        </p>
      </div>

      {/* Active Alerts Count */}
      <div className="px-6 py-4">
        <button
          onClick={openActiveAlertsPopup}
          className="w-full bg-gradient-to-r from-teal-500 to-teal-600 rounded-3xl p-6 text-white shadow-lg hover:shadow-xl transition-all"
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm opacity-90 mb-1">Active Alerts</p>
              <p className="text-4xl">{activeAlertsCount}</p>
            </div>

            <div
              className="w-16 h-16 rounded-full bg-white/20 flex items-center justify-center"
              onClick={(e) => {
                e.stopPropagation();
                openActiveAlertsPopup();
              }}
              style={{ cursor: "pointer" }}
              role="button"
              aria-label="Open active alerts"
            >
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
              onClick={() => openAlertPopup(alert)}
              className={`w-full bg-white rounded-3xl p-5 shadow-sm border-2 ${styles.border} hover:shadow-md transition-all text-left`}
            >
              <div className="flex items-start gap-4 mb-4">
                <div
                  className={`w-12 h-12 rounded-2xl ${styles.iconBg} flex items-center justify-center flex-shrink-0`}
                >
                  <Icon className={`w-6 h-6 ${styles.iconColor}`} />
                </div>

                <div className="flex-1">
                  <div className="flex items-start justify-between mb-2">
                    <h3 className="text-gray-800">{alert.title}</h3>
                    <div
                      className={`w-2 h-2 rounded-full ${styles.badge} ${
                        alert.type === "low" ? "opacity-0" : ""
                      }`}
                    />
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
            {/* High Risk */}
            <button
              onClick={() => toggleNotification("highRisk")}
              className="w-full flex items-center justify-between hover:bg-gray-50 p-2 rounded-xl transition-colors"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-2xl bg-red-100 flex items-center justify-center">
                  <Wind className="w-5 h-5 text-red-600" />
                </div>
                <div className="text-left">
                  <p className="text-sm text-gray-800">High Risk Alerts</p>
                  <p className="text-xs text-gray-500">
                    Immediate notifications
                  </p>
                </div>
              </div>
              <Toggle on={notifications.highRisk} />
            </button>

            {/* Daily Summary */}
            <button
              onClick={() => toggleNotification("dailySummary")}
              className="w-full flex items-center justify-between hover:bg-gray-50 p-2 rounded-xl transition-colors"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-2xl bg-yellow-100 flex items-center justify-center">
                  <Bell className="w-5 h-5 text-yellow-600" />
                </div>
                <div className="text-left">
                  <p className="text-sm text-gray-800">Daily Summary</p>
                  <p className="text-xs text-gray-500">8:00 AM each day</p>
                </div>
              </div>
              <Toggle on={notifications.dailySummary} />
            </button>

            {/* Weekly Report */}
            <button
              onClick={() => toggleNotification("weeklyReport")}
              className="w-full flex items-center justify-between hover:bg-gray-50 p-2 rounded-xl transition-colors"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-2xl bg-blue-100 flex items-center justify-center">
                  <Info className="w-5 h-5 text-blue-600" />
                </div>
                <div className="text-left">
                  <p className="text-sm text-gray-800">Weekly Report</p>
                  <p className="text-xs text-gray-500">Sunday evenings</p>
                </div>
              </div>
              <Toggle on={notifications.weeklyReport} />
            </button>
          </div>
        </div>
      </div>

      {/* Popup / Modal */}
      {isOpen && selectedAlert && (
        <div
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center"
          role="dialog"
          aria-modal="true"
          onClick={closePopup}
        >
          <div className="absolute inset-0 bg-black/40" />

          <div
            className="relative w-full sm:max-w-lg bg-white rounded-t-3xl sm:rounded-3xl shadow-2xl p-6 mx-0 sm:mx-6 mb-0 sm:mb-6"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 mb-4">
              <div className="flex items-center gap-3">
                <div
                  className={`w-12 h-12 rounded-2xl ${modalStyles.iconBg} flex items-center justify-center`}
                >
                  <ModalIcon className={`w-6 h-6 ${modalStyles.iconColor}`} />
                </div>
                <div>
                  <p className="text-gray-800 text-lg">{selectedAlert.title}</p>
                  <div className="flex items-center gap-2 mt-1">
                    <span
                      className={`text-xs px-2 py-1 rounded-full ${modalStyles.pill}`}
                    >
                      {selectedAlert.type.toUpperCase()}
                    </span>
                    <span className="text-xs text-gray-400 flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      {selectedAlert.time}
                    </span>
                  </div>
                </div>
              </div>

              <button
                onClick={closePopup}
                className="p-2 rounded-full hover:bg-gray-100 transition-colors"
                aria-label="Close"
              >
                <X className="w-5 h-5 text-gray-600" />
              </button>
            </div>

            <p className="text-sm text-gray-700 mb-4">{selectedAlert.message}</p>

            <div className={`${modalStyles.bg} rounded-2xl p-4 mb-5`}>
              <p className="text-sm text-gray-800">
                <span className="font-medium">Recommendation: </span>
                {selectedAlert.recommendation}
              </p>
            </div>

            <button
              onClick={closePopup}
              className="w-full rounded-2xl py-3 bg-gray-900 text-white hover:opacity-90 transition-opacity"
            >
              Got it
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
