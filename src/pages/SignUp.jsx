import { useState } from "react";
import { AiFillEye, AiFillEyeInvisible } from "react-icons/ai";
import "../styles/AuthPages.css";
import { supabase } from "../supabaseClient";
import { Link } from "react-router";

export default function SignUp() {
    const [form, setForm] = useState({
        full_name: "",
        username: "",
        email: "",
        password: "",
        password_repeated: "",
        preferred_language: "English"
    });
    const [birthDateParts, setBirthDateParts] = useState({
        day: "",
        month: "",
        year: ""
    });
    const [error, setError] = useState(null);
    const [passwordVisible, setPasswordVisible] = useState(false);
    const [afterSub, setAfterSub] = useState(false);
    const [loading, setLoading] = useState();

    function handleChange(e) {
        setError("");
        const { name, value } = e.target;

        setForm(prev => ({
            ...prev,
            [name]: value
        }));
    };

    async function handleSubmit(e) {
        e.preventDefault();
        setLoading(true);
        try {
            if (form.password !== form.password_repeated) throw new Error("Enter the same password twice!");

            // sending to server
            const { data, error: signUpError } = await supabase.auth.signUp({
                email: form.email,
                password: form.password,
                options: {
                    emailRedirectTo: `${window.location.origin}/home`,
                    data: {
                        full_name: form.full_name,
                        username: form.username,
                        preferred_language: form.preferred_language,
                    }
                }
            });

            if (signUpError) throw signUpError;
            setAfterSub(true);
        } catch (error) {
            setError("Error: " + error.message);
            setLoading(false);
        };

    };

    return (
        <div className="signUpPage">
            {afterSub ? <div>
                <h2 className="authTitle">Now, you can close this Tab and check for the Confirmation Email!</h2>
            </div> :
                <form className="authForm" onSubmit={handleSubmit}>
                    <h2 className="authTitle">Create your Account</h2>
                    <h3 style={{ color: "red" }}>{error}</h3>
                    <label className="authLabel">
                        Full Name
                        <input
                            className="authInput"
                            type="text"
                            name="full_name"
                            value={form.full_name}
                            onChange={handleChange}
                            placeholder="Someone Someone'vich"
                            required
                        />
                    </label>

                    <label className="authLabel">
                        Username
                        <input
                            className="authInput"
                            type="text"
                            name="username"
                            value={form.username}
                            onChange={handleChange}
                            placeholder="A Unique Username"
                            required
                        />
                    </label>

                    <label className="authLabel">
                        Email
                        <input
                            className="authInput"
                            type="email"
                            name="email"
                            value={form.email}
                            onChange={handleChange}
                            placeholder="you@example.com"
                            required
                        />
                    </label>

                    <label className="authLabel">
                        Password
                        <div className="passwordField">
                            <input
                                className="authInput"
                                type={passwordVisible ? "text" : "password"}
                                name="password"
                                value={form.password}
                                onChange={handleChange}
                                placeholder="Create a password"
                                required
                                minLength={8}
                            />
                            <button
                                type="button"
                                className="passwordToggle"
                                onClick={() => setPasswordVisible(prev => !prev)}
                                aria-label={passwordVisible ? "Hide password" : "Show password"}
                            >
                                {passwordVisible ? <AiFillEyeInvisible style={{ color: "black" }} /> : <AiFillEye style={{ color: "black" }} />}
                            </button>
                        </div>
                    </label>

                    <label className="authLabel">
                        Repeat password
                        <div className="passwordField">
                            <input
                                className="authInput"
                                type={passwordVisible ? "text" : "password"}
                                name="password_repeated"
                                value={form.password_repeated}
                                onChange={handleChange}
                                placeholder="Repeat the password"
                                required
                                minLength={8}
                            />
                            <button
                                type="button"
                                className="passwordToggle"
                                onClick={() => setPasswordVisible(prev => !prev)}
                                aria-label={passwordVisible ? "Hide password" : "Show password"}
                            >
                                {passwordVisible ? <AiFillEyeInvisible style={{ color: "black" }} /> : <AiFillEye style={{ color: "black" }} />}
                            </button>
                        </div>
                    </label>

                    <label className="authLabel">
                        Preferred language
                        <select
                            className="authSelect"
                            name="preffered_language"
                            value={form.preferred_language}
                            onChange={handleChange}
                        >
                            <option value="en">English</option>
                        </select>
                    </label>

                    <button className="defaultBtn" type="submit" disabled={loading}>
                        {loading ? "Wait..." : "Sign up"}
                    </button>

                    <h2>{"Already have an account?  "}</h2><Link to={"/login"}>Log In</Link>
                </form>}
        </div>
    );
};