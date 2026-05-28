import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import logo from "../../assets/images/logo/naavi_final_logo2.png";
import loadinglogo from "./loadinglogo.svg";

const AdminLogin = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [isError, setIsError] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const [showPassword, setShowPassword] = useState(false);
    const [forgotPassword, setForgotPassword] = useState(false);
    const [forgotPasswordStep, setForgotPasswordStep] = useState(1);
    const [newPassword2, setNewPassword2] = useState('');
    const [showNewPassword, setShowNewPassword] = useState(false);
    const [passwordResetMsg, setPasswordResetMsg] = useState('');
    const [code, setCode] = useState('');
    const navigate = useNavigate();

    const BASE_URL = process.env.REACT_APP_API_BASE_URL;

    const handleLogin = async () => {
        if (!email || !password) return;
        setIsLoading(true);
        try {
            const response = await axios.post(`${BASE_URL}/api/admin/login`, { email, password });
            if (response.status === 200) {
                localStorage.setItem("adminuser", JSON.stringify({ email }));
                navigate('/admin/dashboard/accountants');
            }
        } catch (error) {
            setIsError(true);
            console.error('Login failed:', error);
        } finally {
            setIsLoading(false);
        }
    };

    const handleKeyDown = (e) => {
        if (e.key === 'Enter') handleLogin();
    };

    const initiateForgotPassword = () => {
        setIsLoading(true);
        axios.post(`https://gxauth.apimachine.com/gx/user/password/forgot/request`, {
            email,
            app_code: "naavi",
        }).then((response) => {
            if (response?.data?.status) {
                setIsLoading(false);
                setForgotPasswordStep(2);
            }
        }).catch((error) => {
            console.log(error);
            setIsLoading(false);
        });
    };

    const submitForgotPassword = () => {
        axios.post(`https://gxauth.apimachine.com/gx/user/password/forgot/confirm`, {
            email, code, newPassword: newPassword2,
        }).then((response) => {
            if (response?.data?.status) {
                setPasswordResetMsg("Password reset successfully.");
                setForgotPassword(false);
                setForgotPasswordStep(1);
                setEmail("");
                setCode("");
                setNewPassword2("");
            }
        }).catch((error) => console.log(error));
    };

    return (
        <>
            <style>{`
                @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@300;400;500;600;700&family=Sora:wght@400;600;700&display=swap');

                * { box-sizing: border-box; margin: 0; padding: 0; }

                .al-root {
                    min-height: 100vh;
                    width: 100%;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    background: #e8edf2;
                    font-family: 'DM Sans', sans-serif;
                    position: relative;
                    overflow: hidden;
                }

                .al-root::before {
                    content: '';
                    position: absolute;
                    top: -120px;
                    right: -120px;
                    width: 480px;
                    height: 480px;
                    border-radius: 50%;
                    background: radial-gradient(circle, rgba(42,130,82,0.12) 0%, transparent 70%);
                    pointer-events: none;
                }

                .al-root::after {
                    content: '';
                    position: absolute;
                    bottom: -80px;
                    left: -80px;
                    width: 360px;
                    height: 360px;
                    border-radius: 50%;
                    background: radial-gradient(circle, rgba(26,86,219,0.08) 0%, transparent 70%);
                    pointer-events: none;
                }

                .al-card {
                    background: #ffffff;
                    border-radius: 20px;
                    box-shadow: 0 4px 6px rgba(0,0,0,0.04), 0 20px 60px rgba(0,0,0,0.10);
                    width: 100%;
                    max-width: 420px;
                    padding: 28px 36px 24px;
                    position: relative;
                    z-index: 1;
                    animation: slideUp 0.4s cubic-bezier(0.16, 1, 0.3, 1) both;
                }

                @keyframes slideUp {
                    from { opacity: 0; transform: translateY(24px); }
                    to   { opacity: 1; transform: translateY(0); }
                }

                .al-logo-wrap {
                    display: flex;
                    justify-content: center;
                    margin-bottom: 14px;
                }

                .al-logo {
                    height: 40px;
                    object-fit: contain;
                }

                .al-title {
                    font-family: 'Sora', sans-serif;
                    font-size: 19px;
                    font-weight: 700;
                    color: #111827;
                    text-align: center;
                    margin-bottom: 4px;
                    letter-spacing: -0.3px;
                }

                .al-subtitle {
                    font-size: 12.5px;
                    color: #6b7280;
                    text-align: center;
                    margin-bottom: 18px;
                    font-weight: 400;
                }

                .al-success-msg {
                    background: #ecfdf5;
                    border: 1px solid #a7f3d0;
                    border-radius: 10px;
                    color: #065f46;
                    font-size: 12.5px;
                    padding: 8px 12px;
                    margin-bottom: 14px;
                    text-align: center;
                }

                .al-error-box {
                    background: #fef2f2;
                    border: 1px solid #fecaca;
                    border-radius: 10px;
                    color: #b91c1c;
                    font-size: 12.5px;
                    padding: 8px 12px;
                    margin-bottom: 14px;
                    display: flex;
                    align-items: flex-start;
                    gap: 8px;
                    line-height: 1.5;
                }

                .al-error-icon {
                    flex-shrink: 0;
                    margin-top: 1px;
                    font-size: 14px;
                }

                .al-field {
                    margin-bottom: 12px;
                }

                .al-label {
                    display: block;
                    font-size: 12px;
                    font-weight: 600;
                    color: #374151;
                    margin-bottom: 5px;
                    letter-spacing: 0.01em;
                }

                .al-input-wrap {
                    position: relative;
                }

                .al-input {
                    width: 100%;
                    height: 44px;
                    border: 1.5px solid #e5e7eb;
                    border-radius: 12px;
                    padding: 0 14px;
                    font-size: 13.5px;
                    font-family: 'DM Sans', sans-serif;
                    color: #111827;
                    background: #f9fafb;
                    transition: border-color 0.18s, background 0.18s, box-shadow 0.18s;
                    outline: none;
                }

                .al-input:focus {
                    border-color: #2a8252;
                    background: #fff;
                    box-shadow: 0 0 0 3px rgba(42,130,82,0.10);
                }

                .al-input.has-toggle {
                    padding-right: 44px;
                }

                .al-input.error {
                    border-color: #f87171;
                    background: #fff8f8;
                }

                .al-eye-btn {
                    position: absolute;
                    right: 14px;
                    top: 50%;
                    transform: translateY(-50%);
                    background: none;
                    border: none;
                    cursor: pointer;
                    padding: 4px;
                    color: #9ca3af;
                    display: flex;
                    align-items: center;
                    outline: none;
                    box-shadow: none;
                }

                .al-eye-btn:hover { color: #6b7280; }
                .al-eye-btn:focus { outline: none; box-shadow: none; }

                .al-forgot {
                    display: block;
                    text-align: right;
                    font-size: 12px;
                    color: #2a8252;
                    font-weight: 500;
                    cursor: pointer;
                    margin-top: -6px;
                    margin-bottom: 16px;
                    text-decoration: none;
                    transition: opacity 0.15s;
                }

                .al-forgot:hover { opacity: 0.7; }

                .al-btn {
                    width: 100%;
                    height: 44px;
                    border-radius: 12px;
                    border: none;
                    font-family: 'DM Sans', sans-serif;
                    font-size: 14px;
                    font-weight: 600;
                    cursor: pointer;
                    transition: transform 0.15s, box-shadow 0.15s, opacity 0.15s;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    gap: 8px;
                    letter-spacing: 0.01em;
                }

                .al-btn-primary {
                    background: linear-gradient(135deg, #2a8252 0%, #1f6640 100%);
                    color: #fff;
                    box-shadow: 0 2px 8px rgba(42,130,82,0.30);
                }

                .al-btn-primary:hover:not(:disabled) {
                    transform: translateY(-1px);
                    box-shadow: 0 6px 16px rgba(42,130,82,0.35);
                }

                .al-btn-primary:active:not(:disabled) {
                    transform: translateY(0);
                }

                .al-btn-primary:disabled {
                    opacity: 0.5;
                    cursor: not-allowed;
                }

                .al-btn-ghost {
                    background: transparent;
                    color: #6b7280;
                    border: 1.5px solid #e5e7eb;
                    margin-top: 8px;
                    font-size: 13px;
                }

                .al-btn-ghost:hover {
                    background: #f3f4f6;
                    color: #111827;
                }

                .al-divider {
                    display: flex;
                    align-items: center;
                    gap: 10px;
                    margin: 14px 0;
                    color: #d1d5db;
                    font-size: 12px;
                }

                .al-divider::before, .al-divider::after {
                    content: '';
                    flex: 1;
                    height: 1px;
                    background: #e5e7eb;
                }

                .al-footer {
                    text-align: center;
                    margin-top: 16px;
                    font-size: 11px;
                    color: #9ca3af;
                }

                /* Loading overlay */
                .al-loading-overlay {
                    position: fixed;
                    inset: 0;
                    background: rgba(255,255,255,0.75);
                    backdrop-filter: blur(4px);
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    z-index: 100;
                }

                .al-spinner {
                    width: 44px;
                    height: 44px;
                    border: 3px solid #e5e7eb;
                    border-top-color: #2a8252;
                    border-radius: 50%;
                    animation: spin 0.7s linear infinite;
                }

                @keyframes spin {
                    to { transform: rotate(360deg); }
                }
            `}</style>

            <div className="al-root">
                <div className="al-card">

                    {/* Logo */}
                    <div className="al-logo-wrap">
                        <img className="al-logo" src={logo} alt="Naavi" />
                    </div>

                    {!forgotPassword ? (
                        <>
                            <div className="al-title">Admin Portal</div>
                            <div className="al-subtitle">Sign in to your admin account</div>

                            {passwordResetMsg && (
                                <div className="al-success-msg">✓ {passwordResetMsg}</div>
                            )}

                            {isError && (
                                <div className="al-error-box">
                                    <span className="al-error-icon">⚠</span>
                                    <span>Incorrect credentials. Please check your email and password and try again.</span>
                                </div>
                            )}

                            <div className="al-field">
                                <label className="al-label">Email Address</label>
                                <div className="al-input-wrap">
                                    <input
                                        className={`al-input${isError ? ' error' : ''}`}
                                        type="email"
                                        placeholder="admin@naavi.com"
                                        value={email}
                                        onChange={(e) => { setIsError(false); setEmail(e.target.value); }}
                                        onKeyDown={handleKeyDown}
                                        autoComplete="email"
                                    />
                                </div>
                            </div>

                            <div className="al-field">
                                <label className="al-label">Password</label>
                                <div className="al-input-wrap">
                                    <input
                                        className={`al-input has-toggle${isError ? ' error' : ''}`}
                                        type={showPassword ? 'text' : 'password'}
                                        placeholder="••••••••"
                                        value={password}
                                        onChange={(e) => { setIsError(false); setPassword(e.target.value); }}
                                        onKeyDown={handleKeyDown}
                                        autoComplete="current-password"
                                    />
                                    <button
                                        className="al-eye-btn"
                                        type="button"
                                        onClick={() => setShowPassword(!showPassword)}
                                        tabIndex={-1}
                                    >
                                        {showPassword ? (
                                            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                                <path d="M17.94 17.94A10.07 10.07 0 0112 20c-7 0-11-8-11-8a18.45 18.45 0 015.06-5.94"/>
                                                <path d="M9.9 4.24A9.12 9.12 0 0112 4c7 0 11 8 11 8a18.5 18.5 0 01-2.16 3.19"/>
                                                <line x1="1" y1="1" x2="23" y2="23"/>
                                            </svg>
                                        ) : (
                                            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                                <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/>
                                                <circle cx="12" cy="12" r="3"/>
                                            </svg>
                                        )}
                                    </button>
                                </div>
                            </div>

                            <span className="al-forgot" onClick={() => { setForgotPassword(true); setIsError(false); }}>
                                Forgot password?
                            </span>

                            <button
                                className="al-btn al-btn-primary"
                                onClick={handleLogin}
                                disabled={!email || !password}
                            >
                                Sign In
                            </button>
                        </>
                    ) : forgotPasswordStep === 1 ? (
                        <>
                            <div className="al-title">Reset Password</div>
                            <div className="al-subtitle">Enter your email to receive a reset code</div>

                            <div className="al-field">
                                <label className="al-label">Email Address</label>
                                <input
                                    className="al-input"
                                    type="email"
                                    placeholder="admin@naavi.com"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                />
                            </div>

                            <button
                                className="al-btn al-btn-primary"
                                onClick={() => { if (email) initiateForgotPassword(); }}
                                disabled={!email}
                            >
                                Send Reset Code
                            </button>
                            <button
                                className="al-btn al-btn-ghost"
                                onClick={() => { setForgotPassword(false); setEmail(''); }}
                            >
                                Back to Sign In
                            </button>
                        </>
                    ) : (
                        <>
                            <div className="al-title">Set New Password</div>
                            <div className="al-subtitle">Enter the code sent to your email</div>

                            <div className="al-field">
                                <label className="al-label">Verification Code</label>
                                <input
                                    className="al-input"
                                    type="text"
                                    placeholder="Enter code"
                                    value={code}
                                    onChange={(e) => setCode(e.target.value)}
                                />
                            </div>

                            <div className="al-field">
                                <label className="al-label">New Password</label>
                                <div className="al-input-wrap">
                                    <input
                                        className="al-input has-toggle"
                                        type={showNewPassword ? 'text' : 'password'}
                                        placeholder="New password"
                                        value={newPassword2}
                                        onChange={(e) => setNewPassword2(e.target.value)}
                                    />
                                    <button
                                        className="al-eye-btn"
                                        type="button"
                                        onClick={() => setShowNewPassword(!showNewPassword)}
                                        tabIndex={-1}
                                    >
                                        {showNewPassword ? (
                                            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                                <path d="M17.94 17.94A10.07 10.07 0 0112 20c-7 0-11-8-11-8a18.45 18.45 0 015.06-5.94"/>
                                                <path d="M9.9 4.24A9.12 9.12 0 0112 4c7 0 11 8 11 8a18.5 18.5 0 01-2.16 3.19"/>
                                                <line x1="1" y1="1" x2="23" y2="23"/>
                                            </svg>
                                        ) : (
                                            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                                <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/>
                                                <circle cx="12" cy="12" r="3"/>
                                            </svg>
                                        )}
                                    </button>
                                </div>
                            </div>

                            <button
                                className="al-btn al-btn-primary"
                                onClick={() => { if (code && newPassword2) submitForgotPassword(); }}
                                disabled={!code || !newPassword2}
                            >
                                Reset Password
                            </button>
                            <button
                                className="al-btn al-btn-ghost"
                                onClick={() => { setForgotPassword(false); setForgotPasswordStep(1); setCode(''); setNewPassword2(''); }}
                            >
                                Cancel
                            </button>
                        </>
                    )}

                    <div className="al-footer">Naavi Admin Portal &mdash; Authorized Access Only</div>
                </div>
            </div>

            {isLoading && (
                <div className="al-loading-overlay">
                    <div className="al-spinner" />
                </div>
            )}
        </>
    );
};

export default AdminLogin;