import React from 'react';
import './AdminLogin.css';

const AdminLogin = () => {
    const handleForgotPassword = () => {
        console.log('Forgot password clicked');
    };

    return (
        <>
            <section>
                <div className="admin-login-container">
                    <div className="admin-login-wrapper">
                        <div className="admin-login-header">
                            <h1>Admin Login</h1>
                        </div>
                        <div className="admin-login-form">
                            <form>
                                <div className="admin-login-form-group">
                                    <label htmlFor="email">Email</label>
                                    <input type="email" id="email" name="email" />
                                </div>
                                <div className="admin-login-form-group">
                                    <label htmlFor="password">Password</label>
                                    <input type="password" id="password" name="password" />
                                    <button
                                        type="button"
                                        className="admin-login-forgot"
                                        onClick={handleForgotPassword}
                                    >
                                        Forgot password?
                                    </button>
                                </div>
                                <button type="submit" className="admin-login-submit">Login</button>
                            </form>
                        </div>
                    </div>
                </div>
            </section>
        </>
    )
}

export default AdminLogin;