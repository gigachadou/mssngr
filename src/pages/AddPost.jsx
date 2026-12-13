import { useRef, useState } from "react";
import { createPost } from "../hooks/post";


export default function AddPost() {
    const [error, setError] = useState(null);
    const [status, setStatus] = useState(null); // null | "loading" | "success"

    const headerRef = useRef(null);
    const textRef = useRef(null);
    const timerRef = useRef(null);

    async function handlePost() {
        clearTimeout(timerRef.current);
        setError(null);

        const header = headerRef.current.value.trim();
        const text = textRef.current.value.trim();

        if (!text) {
            setStatus(null);
            setError("Content can not be blank");
            return;
        }

        if (!header) {
            setStatus(null);
            setError("Header can not be blank");
            return;
        }

        setStatus("loading");

        try {
            const { error } = await createPost(header, text);
            if (error) throw error;

            headerRef.current.value = "";
            textRef.current.value = "";
            setStatus("success");
            timerRef.current = setTimeout(() => setStatus(null), 5000);
        } catch (err) {
            setStatus(null);
            setError(err?.message ?? String(err));
        }
    }

    return (
        <div className="add_post">
            <div className="add_post_container">
                <h1>Make a new Post</h1>
                {error && <h4 style={{backgroundColor: "red", color: "white"}}>{error}</h4>}
                <input type="text" ref={headerRef} placeholder="Header" maxLength={100}/>
                <textarea ref={textRef} rows="14" placeholder="Tell your friends what is up..." maxLength={5000} />
                {status && <h4 style={{backgroundColor: "green", color: "white"}}>{status === "loading" ? "Loading..." : "Posted Successfully!"}</h4>}
                <button className="defaultBtn" disabled={status === "loading"} onClick={handlePost}>
                    Post
                </button>
            </div>
        </div>
    );
}