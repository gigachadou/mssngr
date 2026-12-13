export default function PostCard({ post }) {
    return (
        <div className="post_card">
            <h3>{post.header}</h3>
            <div className="post_card_content"><h6>{post.content}</h6></div>
        </div>
    )
}