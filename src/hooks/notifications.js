import { supabase } from "../supabaseClient";

// Notification

export const getNotifications = () =>
  supabase
    .from("notifications")
    .select("id, type, is_read, created_at, actor:profiles!actor_id(id, full_name)")
    .order("created_at", { ascending: false })
    .limit(20);

export const markAllRead = () =>
  supabase.from("notifications").update({ is_read: true }).eq("is_read", false);

// Returns a cleanup function
export const subscribeToNotifications = (myId, onChange) => {
  const channel = supabase
    .channel("notifications")
    .on(
      "postgres_changes",
      { event: "INSERT", schema: "public", table: "notifications", filter: `user_id=eq.${myId}` },
      onChange
    )
    .subscribe();

  return () => supabase.removeChannel(channel);
};