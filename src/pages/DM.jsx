import { useEffect, useRef, useState } from "react";
import { Link, useParams } from "react-router";
import { supabase } from "../supabaseClient";
import "../styles/DM.css";
import { loadChat, markChatRead, sendMessage, subscribeToInbox } from "../hooks/inbox";

// Adds messages without duplicates, oldest first
const merge = (current, incoming) => {
    const byId = new Map([...current, ...incoming].map((m) => [m.id, m]));
    return [...byId.values()].sort((a, b) => a.id - b.id);
};

export default function DM() {
    const { friendId } = useParams();
    // The key resets all state when you switch chats
    return <Chat key={friendId} friendId={friendId} />;
}

function Chat({ friendId }) {
    const [friendName, setFriendName] = useState("");
    const [friendUsername, setFriendUsername] = useState("");
    const [messages, setMessages] = useState([]);
    const [text, setText] = useState("");
    const [replyingTo, setReplyingTo] = useState(null);
    const [sending, setSending] = useState(false);
    const [error, setError] = useState("");
    const bottomRef = useRef(null);

    useEffect(() => {
        let active = true;
        let unsubscribe;

        const markRead = async () => {
            const { error } = await markChatRead(friendId);
            if (error) console.error(error.message);
        };

        const start = async () => {
            const { data: { session } } = await supabase.auth.getSession();
            if (!active || !session) return;

            // Subscribe first, so nothing is missed while the chat loads
            unsubscribe = subscribeToInbox(session.user.id, (msg) => {
                if (msg.sender_id !== friendId) return;
                setMessages((prev) => merge(prev, [msg]));
                markRead();
            });

            const [profile, chat] = await Promise.all([
                supabase.from("profiles").select("full_name, username").eq("id", friendId).single(),
                loadChat(friendId),
            ]);
            if (!active) return;

            if (profile.error || chat.error) {
                return setError((profile.error || chat.error).message);
            }

            setFriendName(profile.data.full_name);
            setFriendUsername(profile.data.username);
            setMessages((prev) => merge(prev, chat.data));
            markRead();
        };

        start();

        return () => {
            active = false;
            unsubscribe?.();
        };
    }, [friendId]);

    useEffect(() => {
        bottomRef.current?.scrollIntoView();
    }, [messages]);

    const handleSend = async (e) => {
        e.preventDefault();
        const content = text.trim();
        if (!content || sending) return;

        setSending(true);
        setError("");
        const { data, error } = await sendMessage(friendId, content, replyingTo?.id);
        setSending(false);

        if (error) {
            // 42501: blocked by row level security
            return setError(error.code === "42501" ? "You can only message friends" : error.message);
        }

        setMessages((prev) => merge(prev, [data]));
        setText("");
        setReplyingTo(null);
    };

    return (
        <div className="dm_page">
            <header className="dm_header">
                <Link to="/dms">← Back</Link>
                <Link to={`/u/${friendUsername}`} style={{all: "unset"}}><strong>{friendUsername}</strong></Link>
                {friendName}
            </header>

            <div className="dm_messages">
                {messages.map((msg) => {
                    const mine = msg.sender_id !== friendId;
                    const original = messages.find((m) => m.id === msg.reply_to_id);

                    return (
                        <div key={msg.id} className={mine ? "dm_message mine" : "dm_message"}>
                            {msg.reply_to_id && (
                                <blockquote>{original?.content ?? "< Older message >"}</blockquote>
                            )}
                            <p>{msg.content}</p>
                            <button type="button" onClick={() => setReplyingTo(msg)}>
                                Reply
                            </button>
                        </div>
                    );
                })}
                <div ref={bottomRef} />
            </div>

            {error && <p className="dm_error">{error}</p>}

            {replyingTo && (
                <div className="dm_replying">
                    <span>Replying to: {replyingTo.content}</span>
                    <button type="button" onClick={() => setReplyingTo(null)} aria-label="Cancel reply">
                        ✕
                    </button>
                </div>
            )}

            <form className="dm_form" onSubmit={handleSend}>
                <input
                    value={text}
                    onChange={(e) => setText(e.target.value)}
                    placeholder="Type a message"
                    aria-label="Message"
                    maxLength={2000}
                />
                <button type="submit" disabled={sending || !text.trim()}>
                    Send
                </button>
            </form>
        </div>
    );
}