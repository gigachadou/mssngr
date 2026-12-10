import { useEffect, useState } from "react";
import { Link } from "react-router";
import { supabase } from "../supabaseClient";
import { getFriends } from "../hooks/api";
import { subscribeToInbox } from "../hooks/inbox";

export default function DMsPage() {
    const [friends, setFriends] = useState([]);
    const [error, setError] = useState("");
    const [onLoad, setOnLoad] = useState(false);

    useEffect(() => {
        let active = true;
        let unsubscribe;

        const load = async () => {
            setOnLoad(true);

            try {
                const { data, error } = await getFriends();

                if (!active) return;

                if (error) {
                    setError(error.message);
                    return;
                }

                setFriends(data);
            } catch (err) {
                if (active) setError(err.message);
            } finally {
                if (active) setOnLoad(false);
            }
        };

        const start = async () => {
            setOnLoad(true);

            const { data: { session } } = await supabase.auth.getSession();

            if (!active) return;

            if (!session) {
                setOnLoad(false);
                return;
            }

            unsubscribe = subscribeToInbox(session.user.id, load);

            await load();
        };

        start();

        return () => {
            active = false;
            unsubscribe?.();
        };
    }, []);

    return (
        <div className="dms_page">
            <h2>Messages</h2>
            {error && <p>{error}</p>}
            {onLoad ? <div>
                Loading, please wait...
            </div> :
                <div className="dms_container">
                    {friends.map((friend) => (
                        <Link className="dms_card" key={friend.id} to={`/dms/${friend.id}`}>
                            {friend.full_name}
                            {friend.unread_count > 0 && (
                                <span className="unread_badge">{friend.unread_count}</span>
                            )}
                        </Link>
                    ))}
                </div>
            }
        </div>
    );
}