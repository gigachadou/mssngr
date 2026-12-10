import { useState } from "react";
import { AiFillEye, AiFillEyeInvisible } from "react-icons/ai";
import "../styles/AuthPages.css";
import { supabase } from "../supabaseClient";
import { Link, useNavigate } from "react-router";

export default function LogIn() {
    const [form, setForm] = useState({
        email: "",
        password: "",
        password_repeated: "",
    });
    const [error, setError] = useState(null);
    const [passwordVisible, setPasswordVisible] = useState(false);
    const navigator = useNavigate();

    function handleChange(e) {
        const { name, value } = e.target;
        setForm(prev => ({
            ...prev,
            [name]: value
        }));
    };

    async function handleSubmit(e) {
        e.preventDefault();

        try {
            const { data, error } = await supabase.auth.signInWithPassword({
                email: form.email,
                password: form.password
            });

            if (error) {
                throw new Error("An Error from the Server: " + error.message);
            };

            console.log(data);
            navigator("/home");
        } catch (error) {
            setError(error.message);
        };

    };

    return (
        <div className="signUpPage">
            <form className="authForm" onSubmit={handleSubmit}>
                <h2 className="authTitle">Log In</h2>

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
                        />
                        <button
                            type="button"
                            className="passwordToggle"
                            onClick={() => setPasswordVisible(prev => !prev)}
                            aria-label={passwordVisible ? "Hide password" : "Show password"}
                        >
                            {passwordVisible ? <AiFillEyeInvisible /> : <AiFillEye />}
                        </button>
                    </div>
                </label>
                <h4 style={{color: "red"}}>{error}</h4>
                <button className="authButton" type="submit">
                    Log In
                </button>

                <h2>{"Not have an account yet?  "}</h2><Link to={"/signup"}>Sign Up</Link>
            </form>
        </div>
    );
};