import { supabase } from "../supabaseClient";

// Messages
export const loadChat = (friendId) =>
    supabase
        .from("messages")
        .select("*")
        .or(`sender_id.eq.${friendId},receiver_id.eq.${friendId}`)
        .order("created_at");

export const sendMessage = (friendId, content, replyToId = null) =>
    supabase
        .from("messages")
        .insert({ receiver_id: friendId, content, reply_to_id: replyToId })
        .select()
        .single();

// Returns a cleanup function
export const subscribeToInbox = (myId, onMessage) => {
    const channel = supabase
        .channel(`inbox-${crypto.randomUUID()}`)
        .on(
            "postgres_changes",
            { event: "INSERT", schema: "public", table: "messages", filter: `receiver_id=eq.${myId}` },
            (payload) => onMessage(payload.new)
        )
        .subscribe();

    return () => supabase.removeChannel(channel);
};


export const markChatRead = (friendId) =>
    supabase
        .from("messages")
        .update({ read_at: new Date().toISOString() })
        .eq("sender_id", friendId)
        .is("read_at", null);