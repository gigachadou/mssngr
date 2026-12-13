import { useContext, useState } from "react";
import { getPosts } from "../hooks/post";
import PostCard from "../components/PostCard";
import { SessionContext } from "../sessionContext";
import "../styles/Home.css";

export default function Home() {
    const session = useContext(SessionContext);

    const [posts, setPosts] = useState([]);
    const [loading, setLoading] = useState(false);
    const [hasMore, setHasMore] = useState(true);

    const loadPosts = async () => {
        if (loading || !hasMore) return;

        setLoading(true);

        const lastPost = posts[posts.length - 1];

        const { data, error } = await getPosts(
            10,
            lastPost
                ? {
                    created_at: lastPost.created_at,
                    id: lastPost.id
                }
                : null
        );

        if (error) {
            console.error(error);
            setLoading(false);
            return;
        }

        setPosts(prev => [...prev, ...data]);
        setHasMore(data.length === 10);
        setLoading(false);
    };

    return (
        <div className="home">
            <h1>Welcome Home, {session?.user?.user_metadata?.full_name}</h1>
            <div className="home_posts_container">
                <div className="home_posts">
                    {!posts.length ? <div></div> :
                        posts.map((post) => {
                            return <PostCard key={post.id} post={post} />
                        })
                    }
                </div>
                <button onClick={loadPosts} disabled={loading || !hasMore}>
                    {loading ? "Loading..." : hasMore ? "Load more" : "No more posts"}
                </button>
            </div>
        </div>
    )
}