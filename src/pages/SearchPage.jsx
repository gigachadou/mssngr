import { useEffect, useState } from "react"
import { searchUsers } from "../hooks/search";
import { acceptRequest, removeFriend, sendRequest } from "../hooks/friendship";

export default function SearchPage() {
    const [query, setQuery] = useState("");
    const [list, setList] = useState([]);
    const [error, setError] = useState(null);

    useEffect(() => {
        setError("");

        if (!query.trim()) {
            setList([]);
            return;
        }

        const timer = setTimeout(async () => {
            const { data, error } = await searchUsers(query);
            if (error) {
                setError(error.message);
                setList([]);
            } else {
                setList(data);
            }
        }, 800);

        return () => {
            clearTimeout(timer);
        }
    }, [query]);

    const handleAdd = async (e, friendId) => {
        const btn = e.currentTarget;
        btn.disabled = true;
        const { error } = await sendRequest(friendId);
        if (error) {
            btn.disabled = false;
            return setError(error.message);
        }

        setList((prev) =>
            prev.map((u) => (u.id === friendId ? { ...u, relation: "requested" } : u))
        );
    };

    const handleRemove = async (e, friendId) => {
        const btn = e.currentTarget;
        btn.disabled = true;
        const { error } = await removeFriend(friendId);
        if (error) {
            btn.disabled = false;
            return setError(error.message);
        }

        setList((prev) =>
            prev.map((u) => (u.id === friendId ? { ...u, relation: "none" } : u))
        );
    };

    const handleAccept = async (e, friendId) => {
        const btn = e.currentTarget;
        btn.disabled = true;
        const { error } = await acceptRequest(friendId);
        if (error) {
            btn.disabled = false;
            return setError(error.message);
        }

        setList((prev) =>
            prev.map((u) => (u.id === friendId ? { ...u, relation: "friends" } : u))
        );
    };

    return (
        <div className="search_page">
            <h2>Search for your friends, send them a Friendship Request</h2>
            <h3 style={{ color: "red" }}>{error}</h3>
            <input type="text" onChange={(e) => setQuery(e.target.value)} />
            {!list ? <div></div> :
                <div className="search_page_results">
                    {list.map((user) => {
                        return (
                            <div className="search_page_card" key={user.id}>
                                <div>{user.full_name}</div>
                                {user.relation === "none" && <button onClick={(e) => handleAdd(e, user.id)} className="defaultBtn">Request</button>}
                                {user.relation === "received" && <button className="defaultBtn" onClick={(e) => handleAccept(e, user.id)}>Accept</button>}
                                {user.relation === "requested" && (
                                    <button className="defaultBtn" onClick={(e) => handleRemove(e, user.id)}>Cancel request</button>
                                )}
                                {user.relation === "friends" && (
                                    <button className="defaultBtn" onClick={(e) => {
                                        if (window.confirm(`Remove ${user.full_name}?`)) handleRemove(e, user.id);
                                    }}>
                                        Unfriend
                                    </button>
                                )}
                            </div>
                        )
                    })}
                </div>
            }
        </div>
    )
}