import { useContext, useEffect, useState } from "react"
import { SessionContext } from "../sessionContext"
import { getUserPosts } from "../hooks/post";
import PostCard from "../components/PostCard";
import { getUserById, updateFullName } from "../hooks/api";

export default function SelfProfile() {
    const session = useContext(SessionContext);
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [onEdit, setOnEdit] = useState(false);
    const [fullname, setFullname] = useState("");

    useEffect(() => {
        let ignore = false;

        const load = async () => {
            setLoading(true);
            setError(null);
            setUser(null);
            setFullname("");

            const { data, error } = await getUserById(session?.user?.id);

            if (ignore) return;

            if (error) {
                setError(error.message);
            } else if (!data) {
                setError("User not found");
            } else {
                setUser(data);
                setFullname(data.full_name)
            }

            setLoading(false);
        };

        if (session?.user) {
            load();
        }

        return () => {
            ignore = true;
        };
    }, [session?.user?.id]);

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

    const handleUpdate = async (btn) => {
        btn.disabled = true;
        const { data, error } = await updateFullName(fullname);

        if (error) {
            console.error(error);
            return;
        }

        setUser(data);
        setOnEdit(false);
        btn.disabled = false;
    };

    return (
        <div className="profile_page">
            {loading ? <div>Loading, please wait...</div> :
                <div className="profile_info_container">
                    {error && <h4 style={{ color: "red" }}>{error}</h4>}
                    {!user ? <div>User not found</div> :
                        <>
                            <h1>{user.username}</h1>
                            {!onEdit ? <h2>{user.full_name}</h2> :
                                <div className="self_edit">
                                    <input type="text" value={fullname} onChange={(e) => setFullname(e.target.value)} />
                                    <div>
                                        <button className="defaultBtn" onClick={(e) => handleUpdate(e.currentTarget)}>Submit</button>
                                        <button className="defaultBtn" onClick={() => setOnEdit(false)}>Cancel</button>
                                    </div>
                                </div>
                            }
                        </>}
                    <button className="defaultBtn" style={{ width: "100px" }} onClick={() => setOnEdit(true)}>Edit</button>
                </div>}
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