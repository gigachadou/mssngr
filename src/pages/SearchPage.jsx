import { useEffect, useState } from "react"
import { searchUsers } from "../hooks/search";
import { acceptRequest, removeFriend, sendRequest } from "../hooks/friendship";
import { Link } from "react-router";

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
            const { data, error } = await searchUsers(query.trim());
            if (error) {
                setError(error.message);
                setList([]);
            } else {
                setList(data);
                console.log(data);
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
            prev.map((u) => (u.id === friendId ? { ...u, relationship: "requested" } : u))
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
            prev.map((u) => (u.id === friendId ? { ...u, relationship: "none" } : u))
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
            prev.map((u) => (u.id === friendId ? { ...u, relationship: "friends" } : u))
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
                        console.log(user);
                        return (
                            <div className="search_page_card" key={user.id}>
                                <div>
                                    <Link to={`/u/${user.username}`} style={{ all: "unset" }}>
                                        <strong>{user.username}</strong>
                                        <div>{user.full_name}</div>
                                    </Link>
                                </div>
                                {user.relationship === "none" && <button onClick={(e) => handleAdd(e, user.id)} className="defaultBtn">Request</button>}
                                {user.relationship === "received" && <button className="defaultBtn" onClick={(e) => handleAccept(e, user.id)}>Accept</button>}
                                {user.relationship === "requested" && (
                                    <button className="defaultBtn" onClick={(e) => handleRemove(e, user.id)}>Cancel request</button>
                                )}
                                {user.relationship === "friends" && (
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