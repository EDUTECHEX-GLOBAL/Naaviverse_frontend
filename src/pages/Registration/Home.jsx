import React, { useEffect, useState } from 'react';
import { useLocation, useNavigate } from "react-router-dom";
import axios from 'axios';
import "./App.scss";

import logo from "../../logos/naavi_final_logo2.png";
import regBg from "./assets/images/regnaavi1.jpg";
import tickMark from "./tick.svg";
import tickMarkValid from "./tickMarkValid.svg";
import { ApplyWelcomeBonus } from "../../views/inner-pages/pages/services/wallet";

const BASE_URL = process.env.REACT_APP_API_BASE_URL;

const NewHomePage = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const [userName, setUserName] = useState("");
  const [userEmail, setUserEmail] = useState("");
  const [userPassword, setUserPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [partnerType, setPartnerType] = useState("");
  const [showOtp, setShowOtp] = useState(false);
  const [userOtp, setUserOtp] = useState('');
  const [wrongOtp, setWrongOtp] = useState(false);
  const [loading, setLoading] = useState(false);
  const [signupRole, setSignupRole] = useState("");
  const [showPassReq, setShowPassReq] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [eyePw, setEyePw] = useState(false);
  const [eyeConfirm, setEyeConfirm] = useState(false);

  const [validations, setValidations] = useState({
    capitalLetter: false,
    specialCharacter: false,
    tenCharacters: false,
    oneNumber: false,
  });

  useEffect(() => {
    const urlParams = new URLSearchParams(location.search);
    const role = urlParams.get("role");
    setSignupRole(role || "Accountants");
  }, [location]);

  const isUser = signupRole === "Users";
  const isPartner = signupRole === "Accountants";

  useEffect(() => {
    validatePassword(userPassword);
  }, [userPassword]);

  const validatePassword = (password) => {
    setValidations({
      capitalLetter: /[A-Z]/.test(password),
      specialCharacter: /[!@#$%^&*()_+\-=[\]{};':"\\|,.<>/?]/.test(password),
      tenCharacters: password.length >= 10,
      oneNumber: /[0-9]/.test(password),
    });
  };

  const allValid =
    userEmail &&
    userName &&
    (isUser || partnerType) &&
    userPassword &&
    confirmPassword &&
    userPassword === confirmPassword &&
    validations.capitalLetter &&
    validations.specialCharacter &&
    validations.tenCharacters &&
    validations.oneNumber;

  const handleCreateAccount = () => {
    if (isPartner && !partnerType) {
      alert("Please select a Partner Type.");
      return;
    }
    if (!allValid) {
      alert("Ensure all password requirements are met.");
      return;
    }
    setLoading(true);
    axios.post(`${BASE_URL}/api/auth/checkEmailDuplicate`, { email: userEmail })
      .then(({ data }) => {
        if (data.count === 1) {
          setLoading(false);
          setErrorMessage("This email is already registered.");
        } else {
          registerUser();
        }
      })
      .catch(() => { setLoading(false); setErrorMessage("Error checking email."); });
  };

  const registerUser = () => {
    const signupUrl = isUser
      ? `${BASE_URL}/api/auth/signup`
      : `${BASE_URL}/api/partner/signup`;

    const payload = isUser
      ? { username: userName, email: userEmail, password: userPassword }
      : { username: userName, email: userEmail, password: userPassword, partnerType };

    axios.post(signupUrl, payload)
      .then(({ data }) => {
        setLoading(false);
        if (data.success) setShowOtp(true);
        else alert("Signup failed.");
      })
      .catch(() => { setLoading(false); alert("Signup failed."); });
  };

  const confirmEmail = () => {
    const verifyOtpUrl = isUser
      ? `${BASE_URL}/api/auth/verifyotp`
      : `${BASE_URL}/api/partner/verifyotp`;

    axios.post(verifyOtpUrl, {
      email: userEmail.trim(),
      username: userName.trim(),
      otp: userOtp.trim(),
    })
      .then(({ data }) => {
        if (data.success) {
          if (isUser) {
            ApplyWelcomeBonus(userEmail.trim().toLowerCase())
              .then(() => console.log("Welcome bonus applied"))
              .catch((err) => console.error("Welcome bonus failed:", err.message));
          }
          navigate(`/login?role=${signupRole}`);
        } else {
          setWrongOtp(true);
        }
      })
      .catch(() => alert("OTP verification failed."));
  };

  return (
    <div className="reg-root">
      {/* ── LEFT: photo panel ── */}
      <div className="reg-left">
        <img src={regBg} alt="Naavi registration" className="reg-left__img" />
        <div className="reg-left__overlay">
          <div className="reg-left__badge">
            <span className="reg-left__badge-dot" />
            Join Naaviverse
          </div>
          <div className="reg-left__quote">
            "Build your future with the right guidance"
          </div>
          <div className="reg-left__stats">
            <div className="reg-left__stat">
              {/* <span className="reg-left__stat-num">10k+</span> */}
              <span className="reg-left__stat-label">AI Guidance</span>
            </div>
            <div className="reg-left__stat-divider" />
            <div className="reg-left__stat">
              {/* <span className="reg-left__stat-num">500+</span> */}
              <span className="reg-left__stat-label">Smart Careers</span>
            </div>
            <div className="reg-left__stat-divider" />
            <div className="reg-left__stat">
              {/* <span className="reg-left__stat-num">Free</span> */}
              <span className="reg-left__stat-label">Trusted Paths</span>
            </div>
          </div>
        </div>
      </div>

      {/* ── RIGHT: form panel ── */}
      <div className="reg-right">
        <div className="reg-right__inner">

          {/* Logo */}
          <img src={logo} alt="Naavi" className="reg-logo" />

          {/* Heading */}
          <h2 className="reg-heading">
            {showOtp ? "Verify your email" : "Create account"}
          </h2>
          <div className="reg-sub">
            {showOtp
              ? `Enter the 6-digit code sent to ${userEmail}`
              : isUser
              ? "Sign up as a User"
              : "Sign up as a Partner"}
          </div>

          {/* ── OTP STATE ── */}
          {showOtp ? (
            <>
              {wrongOtp && (
                <div className="reg-error">Incorrect code. Please try again.</div>
              )}
              <div className="reg-field">
                <span className="reg-field__icon reg-field__icon--svg">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <rect x="2" y="4" width="20" height="16" rx="2"/>
                    <path d="M2 7l10 7 10-7"/>
                  </svg>
                </span>
                <input
                  className="reg-field__inp reg-field__inp--otp"
                  type="text"
                  placeholder="6-digit code"
                  maxLength={6}
                  value={userOtp}
                  onChange={(e) => { setUserOtp(e.target.value); setWrongOtp(false); }}
                />
              </div>
              <button className="reg-btn-primary" onClick={confirmEmail}>
                Verify & Continue
              </button>
            </>
          ) : (
            <>
              {/* Error */}
              {errorMessage && (
                <div className="reg-error">{errorMessage}</div>
              )}

              {/* Email */}
              <div className="reg-field">
                <span className="reg-field__icon reg-field__icon--svg">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <rect x="2" y="4" width="20" height="16" rx="2"/>
                    <path d="M2 7l10 7 10-7"/>
                  </svg>
                </span>
                <input
                  className="reg-field__inp"
                  type="email"
                  placeholder="Email address"
                  disabled={showOtp}
                  value={userEmail}
                  onChange={(e) => { setUserEmail(e.target.value); setErrorMessage(""); }}
                />
              </div>

              {/* Username */}
              <div className="reg-field">
                <span className="reg-field__icon reg-field__icon--svg">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <circle cx="12" cy="8" r="4"/>
                    <path d="M4 20c0-4 3.6-7 8-7s8 3 8 7"/>
                  </svg>
                </span>
                <input
                  className="reg-field__inp"
                  type="text"
                  placeholder="Username"
                  disabled={showOtp}
                  value={userName}
                  onChange={(e) => setUserName(e.target.value)}
                />
              </div>

              {/* Partner type dropdown */}
              {isPartner && (
                <div className="reg-field">
                  <span className="reg-field__icon reg-field__icon--svg">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
                      <circle cx="9" cy="7" r="4"/>
                      <path d="M23 21v-2a4 4 0 0 0-3-3.87"/>
                      <path d="M16 3.13a4 4 0 0 1 0 7.75"/>
                    </svg>
                  </span>
                  <select
                    className="reg-field__inp reg-field__select"
                    disabled={showOtp}
                    value={partnerType}
                    onChange={(e) => setPartnerType(e.target.value)}
                  >
                    <option value="">Select partner type</option>
                    <option value="Distributor">Distributor</option>
                    <option value="Vendor">Vendor</option>
                    <option value="Mentor">Mentor</option>
                    <option value="Institution">Institution</option>
                  </select>
                </div>
              )}

              {/* Password */}
              <div className="reg-field">
                <span className="reg-field__icon reg-field__icon--svg">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <rect x="3" y="11" width="18" height="11" rx="2"/>
                    <path d="M7 11V7a5 5 0 0 1 10 0v4"/>
                  </svg>
                </span>
                <input
                  className="reg-field__inp"
                  type={eyePw ? "text" : "password"}
                  placeholder="Password"
                  disabled={showOtp}
                  value={userPassword}
                  onChange={(e) => setUserPassword(e.target.value)}
                />
                <button className="reg-field__eye-btn" onClick={() => setEyePw(!eyePw)} type="button" aria-label="Toggle password">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    {eyePw
                      ? <><path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94"/><path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19"/><line x1="1" y1="1" x2="23" y2="23"/></>
                      : <><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></>
                    }
                  </svg>
                </button>
              </div>

              {/* Confirm Password */}
              <div className={`reg-field ${confirmPassword && userPassword !== confirmPassword ? "reg-field--error" : ""}`}>
                <span className="reg-field__icon reg-field__icon--svg">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M9 12l2 2 4-4"/>
                    <rect x="3" y="11" width="18" height="11" rx="2"/>
                    <path d="M7 11V7a5 5 0 0 1 10 0v4"/>
                  </svg>
                </span>
                <input
                  className="reg-field__inp"
                  type={eyeConfirm ? "text" : "password"}
                  placeholder="Confirm password"
                  disabled={showOtp}
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                />
                <button className="reg-field__eye-btn" onClick={() => setEyeConfirm(!eyeConfirm)} type="button" aria-label="Toggle confirm password">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    {eyeConfirm
                      ? <><path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94"/><path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19"/><line x1="1" y1="1" x2="23" y2="23"/></>
                      : <><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></>
                    }
                  </svg>
                </button>
              </div>

              {/* Password requirements toggle */}
              <button
                className="reg-passreq-toggle"
                onClick={() => setShowPassReq(!showPassReq)}
                type="button"
              >
                {showPassReq ? "Hide" : "See"} password requirements
              </button>

              {showPassReq && (
                <div className="reg-passreq-card">
                  {[
                    { key: "capitalLetter",    label: "One capital letter" },
                    { key: "specialCharacter", label: "One special character" },
                    { key: "tenCharacters",    label: "At least 10 characters" },
                    { key: "oneNumber",        label: "One number" },
                  ].map(({ key, label }) => (
                    <div key={key} className={`reg-passreq-item ${validations[key] ? "reg-passreq-item--ok" : ""}`}>
                      {validations[key]
                        ? <img src={tickMarkValid} alt="✓" />
                        : <img src={tickMark} alt="✗" />
                      }
                      <span>{label}</span>
                    </div>
                  ))}
                </div>
              )}

              {/* Submit button */}
              <button
                className="reg-btn-primary"
                style={{ opacity: allValid ? 1 : 0.5 }}
                onClick={handleCreateAccount}
                disabled={loading}
              >
                {loading ? "Creating account…" : "Next step"}
              </button>

              {/* Back to login */}
              <button
                className="reg-btn-ghost"
                onClick={() => navigate(`/login?role=${signupRole}`)}
                type="button"
              >
                Already have an account? Sign in
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default NewHomePage;