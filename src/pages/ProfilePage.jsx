import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router";
import { getUserByUsername } from "../hooks/api";
import { getUserPosts } from "../hooks/post";
import PostCard from "../components/PostCard";

export default function ProfilePage() {
    const { username } = useParams();
    const [user, setUser] = useState(null);
    const [error, setError] = useState(null);
    const [relationship, setRelationship] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        let ignore = false;

        const load = async () => {
            setLoading(true);
            setError(null);
            setUser(null);
            setRelationship(null);

            const { data, error } = await getUserByUsername(username);

            if (ignore) return;

            if (error) {
                setError(error.message);
            } else if (!data) {
                setError("User not found");
            } else {
                setUser(data);
                setRelationship(data.relationship);
            }

            setLoading(false);
        };

        load();

        return () => {
            ignore = true;
        };
    }, [username]);

    const [posts, setPosts] = useState([]);
    const [loadingPosts, setLoadingPosts] = useState(false);
    const [hasMore, setHasMore] = useState(true);

    const loadPosts = async () => {
        if (loadingPosts || !hasMore) return;

        setLoadingPosts(true);

        const lastPost = posts[posts.length - 1];

        const { data, error } = await getUserPosts(user.id, 10, lastPost);

        if (error) {
            console.error(error);
            setLoadingPosts(false);
            return;
        }

        setPosts(prev => [...prev, ...data]);
        setHasMore(data.length === 10);
        setLoadingPosts(false);
    };

    const navigate = useNavigate();

    const handleAdd = async (e) => {
        const btn = e.currentTarget;
        btn.disabled = true;
        const { error } = await sendRequest(user.id);
        if (error) {
            btn.disabled = false;
            return setError(error.message);
        }

        btn.disabled = false;
        setRelationship("requested");
    };

    const handleRemove = async (e) => {
        const btn = e.currentTarget;
        btn.disabled = true;
        const { error } = await removeFriend(user.id);
        if (error) {
            btn.disabled = false;
            return setError(error.message);
        }

        btn.disabled = false;
        setRelationship("none");
    };

    const handleAccept = async (e) => {
        const btn = e.currentTarget;
        btn.disabled = true;
        const { error } = await acceptRequest(user.id);
        if (error) {
            btn.disabled = false;
            return setError(error.message);
        }

        btn.disabled = false;
        setRelationship("friends");
    };

    return (
        <div className="profile_page">
            {loading ? <h2>Loading, please wait...</h2> :
                <>
                    {error && <h4 style={{ color: "red", margin: 0 }}>{error}</h4>}
                    {!user ? <h2>User not found</h2> : relationship && <>
                        <div className="profile_info_container">
                            <h1>{user.username}</h1>
                            <h2>{user.full_name}</h2>
                        </div>
                        <div style={{ display: "flex", gap: "20px", justifyContent: "center" }}>
                            <button className="defaultBtn" onClick={() => navigate(`/dms/${user.id}`)}>Open the Chat</button>
                            {relationship === "none" && (
                                <button onClick={handleAdd} className="defaultBtn">
                                    Request
                                </button>
                            )}

                            {relationship === "received" && (
                                <button onClick={handleAccept} className="defaultBtn">
                                    Accept
                                </button>
                            )}

                            {relationship === "requested" && (
                                <button onClick={handleRemove} className="defaultBtn">
                                    Cancel request
                                </button>
                            )}
                            {relationship === "friends" && (
                                <button className="defaultBtn" onClick={(e) => {
                                    if (window.confirm(`Remove ${user.full_name}?`)) handleRemove(e);
                                }}>
                                    Unfriend
                                </button>
                            )}
                        </div>
                    </>}
                </>
            }
            <div className="home_posts_container">
                <div className="home_posts">
                    <h3>Posts:</h3>
                    {!posts.length ? <div></div> :
                        posts.map((post) => {
                            return <PostCard key={post.id} post={post} />
                        })
                    }
                </div>
                <button onClick={loadPosts} disabled={loadingPosts || !hasMore}>
                    {loadingPosts ? "Loading..." : hasMore ? "Load more" : "No more posts"}
                </button>
            </div>
        </div>
    )
}