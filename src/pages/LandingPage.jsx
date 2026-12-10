import { useNavigate } from "react-router"

export default function LandingPage() {
    const navigate = useNavigate();
    return (
        <div className="landing_page">
            <h1>Welcome to a small Messenger Web-App</h1>
            <h2>Communicate with your friends across the world!</h2>
            <button onClick={() => navigate("home")}>Explore</button>
        </div>
    )
}