import { useState } from "react";
import { AiFillEye, AiFillEyeInvisible } from "react-icons/ai";
import "../styles/AuthPages.css";
import { supabase } from "../supabaseClient";
import { Link } from "react-router";

export default function SignUp() {
    const [form, setForm] = useState({
        full_name: "",
        email: "",
        password: "",
        password_repeated: "",
        birth_date: "",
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

        if (["birth_day", "birth_month", "birth_year"].includes(name)) {
            const key = name.replace("birth_", "");
            const nextBirthDateParts = {
                ...birthDateParts,
                [key]: value
            };

            const { day, month, year } = nextBirthDateParts;
            let birthDate = "";

            if (day && month && year) {
                const paddedDay = day.padStart(2, "0");
                const paddedMonth = month.padStart(2, "0");
                const candidate = `${year}-${paddedMonth}-${paddedDay}`;
                const parsedDate = new Date(`${candidate}T00:00:00`);

                if (
                    !Number.isNaN(parsedDate.getTime()) &&
                    parsedDate.getFullYear() === Number(year) &&
                    parsedDate.getMonth() + 1 === Number(month) &&
                    parsedDate.getDate() === Number(day)
                ) {
                    birthDate = candidate;
                }
            }

            setBirthDateParts(nextBirthDateParts);
            setForm(prev => ({
                ...prev,
                birth_date: birthDate
            }));
            return;
        }

        setForm(prev => ({
            ...prev,
            [name]: value
        }));
    };
    console.log(form.birth_date)
    async function handleSubmit(e) {
        e.preventDefault();
        setLoading(true);
        try {
            if (form.password !== form.password_repeated) throw new Error("Enter the same password twice!");
            if (!form.birth_date) throw new Error("Enter a valid birth date.");

            // Check if birth date is valid
            const birth = new Date(form.birth_date);
            if (birth > new Date()) throw new Error("You can't be that young, can you?");

            // sending to server
            const { data, error: signUpError } = await supabase.auth.signUp({
                email: form.email,
                password: form.password,
                options: {
                    emailRedirectTo: `${window.location.origin}/home`,
                    data: {
                        full_name: form.full_name,
                        birth_date: form.birth_date,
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
                        Birth date {"(there is no restrictions for age my love, enter your true birth date)"}
                        <div className="birthDateFields">
                            <input
                                className="authInput birthDateInput"
                                type="number"
                                name="birth_day"
                                value={birthDateParts.day}
                                onChange={handleChange}
                                placeholder="DD"
                                min="1"
                                max="31"
                                required
                            />
                            <input
                                className="authInput birthDateInput"
                                type="number"
                                name="birth_month"
                                value={birthDateParts.month}
                                onChange={handleChange}
                                placeholder="MM"
                                min="1"
                                max="12"
                                required
                            />
                            <input
                                className="authInput birthDateInput birthDateYearInput"
                                type="number"
                                name="birth_year"
                                value={birthDateParts.year}
                                onChange={handleChange}
                                placeholder="YYYY"
                                min="1900"
                                max={new Date().getFullYear()}
                                required
                            />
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