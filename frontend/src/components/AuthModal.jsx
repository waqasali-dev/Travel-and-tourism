import React, { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { loginUser, registerUser, loginWithGoogle } from "./authService";
import "./AuthModal.css";
import VisibilityIcon from '@mui/icons-material/Visibility';
import VisibilityOffIcon from '@mui/icons-material/VisibilityOff';

const AuthModal = ({ onClose }) => {
    const dialogRef = useRef(null);
    const [mode, setMode] = useState("login");
    const [form, setForm] = useState({ name: "", identifier: "", password: "" });
    const [showPassword, setShowPassword] = useState(false);
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);
    const isLogin = mode === "login";

    useEffect(() => {
        const dialog = dialogRef.current;
        const previousOverflow = document.body.style.overflow;
        dialog.showModal();
        dialog.querySelector("input")?.focus();
        document.body.style.overflow = "hidden";

        return () => {
            document.body.style.overflow = previousOverflow;
            dialog.close();
        };
    }, []);

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const switchMode = (nextMode) => {
        setMode(nextMode);
        setError("");
    };

    const runAuth = async (action) => {
        setError("");
        setLoading(true);
        try {
            await action();
            onClose();
        } catch (err) {
            setError(err.message);
            setLoading(false);
        }
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log("Form submitted:", form);
        runAuth(() => (isLogin ? loginUser(form) : registerUser(form)));
    };

    return (
        <dialog
            ref={dialogRef}
            className="auth-modal"
            aria-labelledby="auth-title"
            onClose={() => {
                if (!dialogRef.current?.open) onClose();
            }}
            onMouseDown={(e) => {
                if (e.target === dialogRef.current) onClose();
            }}
        >
            <div className="auth-card">
                <div className="auth-top">
                    <div className="auth-brand">
                        <span className="auth-brand-icon">
                            <img src="/logo192.png" alt="" />
                        </span>
                        TOUR &amp; RIDES
                    </div>
                    <button type="button" className="auth-close" onClick={onClose} aria-label="Close">
                        &times;
                    </button>
                </div>

                <h2 id="auth-title" className="auth-title">Sign in to Book Your Tour</h2>
                <p className="auth-subtitle">
                    Save your seat, receive your Booking ID, and track your itinerary in your traveler profile.
                </p>

                <div className="auth-tabs">
                    <button type="button" className={isLogin ? "active" : ""} onClick={() => switchMode("login")}>
                        Log In
                    </button>
                    <button type="button" className={!isLogin ? "active" : ""} onClick={() => switchMode("register")}>
                        Create Account
                    </button>
                </div>

                <form onSubmit={handleSubmit}>
                    {!isLogin && (
                        <div className="auth-field">
                            <label htmlFor="auth-name">Full Name</label>
                            <input id="auth-name" name="name" autoComplete="name"
                                value={form.name} onChange={handleChange} required />
                        </div>
                    )}

                    <div className="auth-field">
                        <label htmlFor="auth-identifier">Email or WhatsApp Number</label>
                        <input id="auth-identifier" name="identifier" autoComplete="username"
                            value={form.identifier} onChange={handleChange} required />
                    </div>

                    <div className="auth-field">
                        <div className="auth-label-row">
                            <label htmlFor="auth-password">Password</label>
                            {isLogin && (
                                <Link to="/forgot-password" className="auth-forgot" onClick={onClose}>
                                    Forgot password?
                                </Link>
                            )}
                        </div>
                        <div className="auth-password">
                            <input id="auth-password" name="password"
                                type={showPassword ? "text" : "password"}
                                autoComplete={isLogin ? "current-password" : "new-password"}
                                minLength={isLogin ? undefined : 8} value={form.password} onChange={handleChange}
                                required
                            />
                            <button type="button" onClick={() => setShowPassword(!showPassword)}
                                aria-label={showPassword ? "Hide password" : "Show password"}>
                                {showPassword ? <VisibilityIcon /> : <VisibilityOffIcon />}
                            </button>
                        </div>
                    </div>

                    {error && <p className="auth-error" role="alert">{error}</p>}

                    <button type="submit" className="auth-submit" disabled={loading}>
                        {loading ? "Please wait..." : isLogin ? "Log In & Continue Booking" : "Create Account & Continue"}
                        {!loading && <span>&rarr;</span>}
                    </button>
                </form>

                <hr className="auth-divider" />

                <button type="button" className="auth-google" disabled={loading}
                    onClick={() => runAuth(loginWithGoogle)}>
                    <span className="auth-google-letter">G</span>
                    Continue with Google
                </button>

                <p className="auth-footer">
                    Already have a Booking ID?{" "}
                    <Link to="/booking-status" onClick={onClose}>Check Booking Status</Link>
                </p>
            </div>
        </dialog>
    );
};

export default AuthModal;