import { useContext } from "react";
import { SessionContext } from "../sessionContext";

export default function Home() {
    const session = useContext(SessionContext);
    console.log(session);
    return (
        <h1>Welcome Home, {session?.user?.user_metadata?.full_name}</h1>
    )
}