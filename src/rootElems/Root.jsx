import { Navigate, Outlet } from "react-router";
import Navbar from "../components/Navbar";
import { useContext, useEffect, useState } from "react";
import { SessionContext } from "../sessionContext";

export default function Root() {
    const session = useContext(SessionContext);

    if (session === "start") return <h1>Opening the session, please wait...</h1>;
    if (!session) return <Navigate to="/login" replace />;

    return (
        <>
            <Navbar />
            <Outlet context={session.user.user_metadata} />
        </>
    );
};