import { X } from "lucide-react";
import NotificationCard from "./NotificationCard";
import moment from "moment"; // Install with `npm install moment`

interface Notification {
  id: number;
  type:  'success' | 'error' | 'warning' | 'info';
  message: string;
  createdAt: string;
  isRead:Boolean;
  userId:number
}

export default function NotificationSidebar({
  isSidebarOpen,
  closeSidebar,
  notifications,
}: {
  isSidebarOpen: boolean;
  closeSidebar: () => void;
  notifications: Notification[];
}) {
  return (
    <div className={`fixed inset-0 z-50 ${isSidebarOpen ? "block" : "hidden"} transition delay-100`}>
      <div className="fixed inset-0 bg-black opacity-50" onClick={closeSidebar}></div>

      <div className="fixed right-0 top-0 h-full w-[32%] border border-gray-100 bg-white shadow-xl">
        <div className="flex flex-col h-full">
          {/* Header */}
          <div className="w-full flex justify-between items-center p-4 border-b border-gray-200 bg-gray-50">
            <p className="text-lg font-semibold">Notifications</p>
            <button
                onClick={closeSidebar}
                className="p-2 border mt-[6%] rounded-full cursor-pointer bg-gray-100"
              >
                <X size={20} />
              </button>
          </div>

          {/* Notification List */}
          <div className="flex-1 overflow-y-auto p-4 space-y-3">
            {notifications?.length > 0 ? (
              notifications?.map((notification) => (
                <NotificationCard
                  key={notification.id}
                  id={notification.id}
                  userId = {notification.userId}
                  type={notification.type}
                  message={notification.message}
                  timestamp={moment(notification.createdAt).fromNow()} // Convert timestamp
                  isRead={notification.isRead}
                />
              ))
            ) : (
              <p className="text-center text-gray-500">No new notifications</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
