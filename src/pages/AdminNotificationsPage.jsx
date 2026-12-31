import { useEffect, useState } from "react";
import FeedbackMessage from "../components/FeedbackMessage.jsx";
import StoreLayout from "../components/StoreLayout.jsx";
import { apiRequest } from "../lib/api.js";

function AdminNotificationsPage() {
  const [notifications, setNotifications] = useState([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    apiRequest("/api/wannan_path_din_admin_ne/notification")
      .then((items) => setNotifications(Array.isArray(items) ? items : []))
      .catch((requestError) => setError(requestError.message))
      .finally(() => setLoading(false));
  }, []);

  return (
    <StoreLayout>
      <div className="mb-8">
        <p className="text-xs font-bold tracking-[1.5px] text-[#9b755a]">AUWAL MONOGRAM · STORE UPDATES</p>
        <h1 className="mt-2 font-serif text-4xl font-medium">Store notifications</h1>
      </div>
      <FeedbackMessage error={error} />
      {loading ? (
        <p className="py-10 text-center text-[#73766d]">Loading notifications…</p>
      ) : notifications.length === 0 ? (
        <p className="rounded-xl border border-[#e8e7df] bg-white p-8 text-center text-[#73766d]">
          No customer activity to show.
        </p>
      ) : (
        <div className="grid gap-3">
          {notifications.map((notification) => (
            <article className="rounded-xl border border-[#e8e7df] bg-white p-5" key={notification._id}>
              <div className="flex flex-wrap justify-between gap-2">
                <h2 className="font-semibold">{notification.title}</h2>
                <time className="text-xs text-[#85877d]">
                  {new Date(notification.createdAt).toLocaleString()}
                </time>
              </div>
              <p className="mt-2 whitespace-pre-wrap text-sm leading-6 text-[#66695f]">
                {notification.content}
              </p>
            </article>
          ))}
        </div>
      )}
    </StoreLayout>
  );
}

export default AdminNotificationsPage;
