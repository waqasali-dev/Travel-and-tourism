import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import VisibilityOutlinedIcon from "@mui/icons-material/VisibilityOutlined";
import VisibilityOffOutlinedIcon from "@mui/icons-material/VisibilityOffOutlined";
import "./AdminLogin.css";

const API = "http://localhost:5000/api/admin";

const AdminLogin = () => {
    const navigate = useNavigate();

    const [screen, setScreen] = useState("login");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [otp, setOtp] = useState("");
    const [newPassword, setNewPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);
    const [message, setMessage] = useState("");
    const [loading, setLoading] = useState(false);

    const changeScreen = (name) => {
        setScreen(name);
        setMessage("");
        setPassword("");
        setOtp("");
        setNewPassword("");
        setShowPassword(false);
    };

    const handleSubmit = async (event) => {
        event.preventDefault();
        setLoading(true);
        setMessage("");

        let url = `${API}/login`;
        let body = { email, password };

        if (screen === "email") {
            url = `${API}/send-otp`;
            body = { email };
        }
        if (screen === "reset") {
            url = `${API}/reset-password`;
            body = { email, otp, newPassword };
        }

        try {
            const response = await fetch(url, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(body),
            });
            const data = await response.json();

            if (!response.ok) {
                setMessage(data.message);
            } else if (screen === "login") {
                localStorage.setItem("adminToken", data.token);
                navigate("/dashboard");
            } else if (screen === "email") {
                changeScreen("reset");
                setMessage(data.message);
            } else {
                changeScreen("login");
                setMessage(data.message);
            }
        } catch (error) {
            setMessage("Could not reach the server.");
        }

        setLoading(false);
    };

    let title = "Admin Login";
    let buttonText = "Login";

    if (screen === "email") {
        title = "Forgot Password";
        buttonText = "Send Code";
    }
    if (screen === "reset") {
        title = "Reset Password";
        buttonText = "Change Password";
    }

    const passwordType = showPassword ? "text" : "password";

    const eyeButton = (
        <button
            type="button"
            className="admin-login-eye"
            onClick={() => setShowPassword(!showPassword)}
            aria-label={showPassword ? "Hide password" : "Show password"}
        >
            {showPassword ? <VisibilityOffOutlinedIcon /> : <VisibilityOutlinedIcon />}
        </button>
    );

    return (
        <section>
            <div className="admin-login-container">
                <div className="admin-login-wrapper">
                    <div className="admin-login-header">
                        <h1>{title}</h1>
                    </div>

                    <div className="admin-login-form">
                        <form onSubmit={handleSubmit}>
                            <div className="admin-login-form-group">
                                <label htmlFor="email">Email</label>
                                <input
                                    type="email"
                                    id="email"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    disabled={screen === "reset"}
                                    required
                                />
                            </div>

                            {screen === "login" && (
                                <div className="admin-login-form-group">
                                    <label htmlFor="password">Password</label>
                                    <div className="admin-login-password">
                                        <input
                                            type={passwordType}
                                            id="password"
                                            value={password}
                                            onChange={(e) => setPassword(e.target.value)}
                                            required
                                        />
                                        {eyeButton}
                                    </div>
                                    <button type="button" className="admin-login-forgot" onClick={() => changeScreen("email")}>
                                        Forgot password?
                                    </button>
                                </div>
                            )}

                            {screen === "reset" && (
                                <>
                                    <div className="admin-login-form-group">
                                        <label htmlFor="otp">6-digit Code</label>
                                        <input
                                            type="text"
                                            id="otp"
                                            inputMode="numeric"
                                            autoComplete="one-time-code"
                                            maxLength={6}
                                            value={otp}
                                            onChange={(e) => setOtp(e.target.value)}
                                            required
                                        />
                                    </div>
                                    <div className="admin-login-form-group">
                                        <label htmlFor="newPassword">New Password</label>
                                        <div className="admin-login-password">
                                            <input
                                                type={passwordType}
                                                id="newPassword"
                                                autoComplete="new-password"
                                                minLength={8}
                                                maxLength={72}
                                                value={newPassword}
                                                onChange={(e) => setNewPassword(e.target.value)}
                                                required
                                            />
                                            {eyeButton}
                                        </div>
                                    </div>
                                </>
                            )}

                            {message && (
                                <p role="status" className={message.includes("code has been sent") || message.includes("Password changed") ? "admin-login-success" : "admin-login-error"}>
                                    {message}
                                </p>
                            )}

                            <button type="submit" className="admin-login-submit" disabled={loading}>
                                {loading ? "Please wait..." : buttonText}
                            </button>

                            {screen !== "login" && (
                                <button type="button" className="admin-login-forgot" onClick={() => changeScreen("login")}>
                                    Back to login
                                </button>
                            )}
                        </form>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default AdminLogin;