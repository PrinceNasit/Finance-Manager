import { CheckCircle, XCircle, AlertTriangle, Info, Check } from "lucide-react";
import { useState } from "react";
import { useDispatch } from "react-redux";
import { AppDispatch } from "../../Store/store";
import readNotifications from "../../Store/Notification/Actions/readNotification";

interface NotificationCardProps {
  id: number;
  type: "success" | "error" | "warning" | "info";
  message: string;
  timestamp: string;
  isRead: Boolean;
  userId: number;
}

const notificationIcons = {
  success: {
    icon: <CheckCircle size={20} className="text-green-500" />,
    bg: "bg-green-100",
    readBg: "bg-green-50",
  },
  error: {
    icon: <XCircle size={20} className="text-red-500" />,
    bg: "bg-red-100",
    readBg: "bg-red-50",
  },
  warning: {
    icon: <AlertTriangle size={20} className="text-yellow-500" />,
    bg: "bg-yellow-100",
    readBg: "bg-yellow-50",
  },
  info: {
    icon: <Info size={20} className="text-blue-500" />,
    bg: "bg-blue-100",
    readBg: "bg-blue-50",
  },
};

export default function NotificationCard({
  id,
  type,
  userId,
  message,
  timestamp,
  isRead,
}: NotificationCardProps) {
  const dispatch = useDispatch<AppDispatch>();
  const { icon, bg, readBg } = notificationIcons[type];
  const onMarkAsRead = (id: number) => {
    dispatch(readNotifications({ userId: userId, id: id, read: !isRead }));
  };

  return (
    <div
      className={`flex items-start gap-3 p-3 rounded-lg shadow-md transition-all duration-200 
      ${isRead ? `${readBg} opacity-70` : `${bg} hover:shadow-lg`}`}
    >
      {icon}
      <div className="flex-1">
        <p className={`text-sm ${isRead ? "text-gray-500" : "text-gray-800"}`}>
          {message}
        </p>
        <span className="text-xs text-gray-600">{timestamp}</span>
      </div>
      {!isRead && (
        <button
          onClick={() => onMarkAsRead(id)}
          className="flex items-center gap-1 text-xs px-2 py-1 rounded-md bg-gray-200 hover:bg-gray-300 text-gray-700 transition"
        >
          <Check size={14} /> Read
        </button>
      )}
    </div>
  );
}
