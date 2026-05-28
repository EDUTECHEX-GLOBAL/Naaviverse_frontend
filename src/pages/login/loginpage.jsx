import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./loginpage.scss";

import eye1 from "../../static/images/login/eye1.svg";
import eye2 from "../../static/images/login/eye2.svg";
import google from "../../static/images/login/google.svg";
import { useStore } from "../../components/store/store.ts";
import logo from "../../logos/naavi_final_logo2.png";
import loadinglogo from "./favicon3.png";
import info from "./info.svg";
import axios from "axios";
import { Loginservice } from "../../services/loginapis";

const BASE_URL = process.env.REACT_APP_API_BASE_URL;

/* ─── Unsplash photos – finance / collaboration theme ─── */
const LEFT_IMAGE =
"https://images.pexels.com/photos/1205651/pexels-photo-1205651.jpeg?auto=compress&cs=tinysrgb&w=900"

const Loginpage = () => {
  const navigate = useNavigate();
  const { loginType, setLoginType } = useStore();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [eye, setEye] = useState(false);
  const [iserror, setIsError] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  /* forgot-password multi-step */
  const [forgotPassword, setForgotPassword] = useState(false);
  const [forgotStep, setForgotStep] = useState(1);
  const [code, setCode] = useState("");
  const [newPassword1, setNewPassword1] = useState("");
  const [newPassword2, setNewPassword2] = useState("");
  const [passwordResetMsg, setPasswordResetMsg] = useState("");
  const [fpLoading, setFpLoading] = useState(false);

  /* ── helpers ── */
  const getProfilePic = async (email, loginType) => {
    try {
      const url =
        loginType === "Users"
          ? `${BASE_URL}/api/auth/get-profile-pic`
          : `${BASE_URL}/api/partner/get-profile-pic`;
      const res = await axios.get(url, { params: { email } });
      if (res.data.status && res.data.profilePic) {
        localStorage.setItem("userProfilePic", res.data.profilePic);
      }
    } catch (_) {}
  };

  /* ── main login ── */
  const handleLogin = async () => {
    setIsLoading(true);
    try {
      const response = await Loginservice({ email, password }, loginType);
      const result = response.data;

      if (!result?.token) {
        setIsError(true);
        setIsLoading(false);
        return;
      }

      localStorage.setItem("authToken", result.token);
      if (result.user) localStorage.setItem("user", JSON.stringify(result.user));
      localStorage.setItem("userType", loginType === "Users" ? "user" : "partner");

      const emailToStore =
        result?.user?.email || result?.partner?.email || email;
      localStorage.setItem("loginEmail", emailToStore);

      if (loginType === "Users") {
        if (result.user) {
          localStorage.setItem("user", JSON.stringify(result.user));
          if (result.user.profilePicture)
            localStorage.setItem("userProfilePic", result.user.profilePicture);
          try {
            const profileRes = await axios.get(
              `${BASE_URL}/api/users/get/${result.user.email}`
            );
            const pd = profileRes.data?.data;
            if (pd?.name) {
              localStorage.setItem("userName", pd.name);
              localStorage.setItem(
                "user",
                JSON.stringify({ ...result.user, name: pd.name })
              );
            }
            if (pd?.profilePicture)
              localStorage.setItem("userProfilePic", pd.profilePicture);
          } catch (_) {}
        }
        navigate("/dashboard/users/home");
      } else {
        const partnerData = result.partner || {};
        let approvalStatus = partnerData.approvalStatus || "";

        try {
          const approvalRes = await axios.get(
            `${BASE_URL}/api/approvals/status?email=${emailToStore}`
          );
          const liveStatus = approvalRes.data?.data?.status;
          if (liveStatus) approvalStatus = liveStatus;
        } catch (_) {}

        let profileData = {};
        try {
          const profileRes = await axios.get(
            `${BASE_URL}/api/partner/get?email=${emailToStore}`
          );
          const raw = profileRes.data?.data || {};
          if (raw?.businessName) {
            profileData = {
              firstName: raw.firstName,
              lastName: raw.lastName,
              businessName: raw.businessName,
            };
          }
        } catch (_) {}

        localStorage.setItem(
          "partner",
          JSON.stringify({ ...partnerData, approvalStatus, ...profileData })
        );

        navigate(
          profileData?.businessName
            ? "/dashboard/accountants/home"
            : "/dashboard/accountants/profile"
        );
      }

      getProfilePic(emailToStore, loginType);
      setIsError(false);
    } catch (_) {
      setIsError(true);
    } finally {
      setIsLoading(false);
    }
  };

  const initiateForgotPassword = async () => {
    if (!email) return;
    setFpLoading(true);
    try {
      const res = await axios.post(
        `${BASE_URL}/${loginType === "Users" ? "api/auth" : "api/partner"}/forgotPassword`,
        { email }
      );
      if (res.data?.success) setForgotStep(2);
      else alert(res.data?.message || "Something went wrong.");
    } catch (_) {
      alert("Failed to send reset email.");
    } finally {
      setFpLoading(false);
    }
  };

  const submitForgotPassword = async () => {
    if (!code || !newPassword2) return;
    try {
      const res = await axios.post(
        `${BASE_URL}/${loginType === "Users" ? "api/auth" : "api/partner"}/updatepassword`,
        { email, code, newPassword: newPassword2 }
      );
      if (res.data?.success) {
        setPasswordResetMsg("Password reset successfully!");
        setForgotPassword(false);
        setForgotStep(1);
        setEmail(""); setCode(""); setNewPassword1(""); setNewPassword2("");
      } else alert(res.data?.message || "Reset failed.");
    } catch (_) {
      alert("Error resetting password.");
    }
  };

  /* ── shared left panel ── */
  const LeftPanel = () => (
    <div className="lp-left">
      <img src={LEFT_IMAGE} alt="Naavi — professionals collaborating" className="lp-left__img" />
      <div className="lp-left__overlay">
        <div className="lp-left__badge">
          <span className="lp-left__badge-dot" />
          AI-Powered Platform
        </div>
        <div className="lp-left__quote">
          "Navigate your career journey with AI-powered confidence"
        </div>
        <div className="lp-left__stats">
          <div className="lp-left__stat">
            {/* <span className="lp-left__stat-num">10k+</span> */}
            <span className="lp-left__stat-label">Career Journey</span>
          </div>
          <div className="lp-left__stat-divider" />
          <div className="lp-left__stat">
            {/* <span className="lp-left__stat-num">500+</span> */}
            <span className="lp-left__stat-label">AI Support</span>
          </div>
          <div className="lp-left__stat-divider" />
          <div className="lp-left__stat">
            {/* <span className="lp-left__stat-num">4.9★</span> */}
            <span className="lp-left__stat-label">Future Focused</span>
          </div>
        </div>
      </div>
    </div>
  );

  /* ── forgot password flow ── */
  if (forgotPassword) {
    return (
      <div className="lp-root">
        <LeftPanel />
        <div className="lp-right">
          <div className="lp-right__inner">
            <img src={logo} alt="Naavi" className="lp-logo" />

            {forgotStep === 1 && (
              <>
                <h2 className="lp-heading">Reset password</h2>
                <p className="lp-sub">Enter your email and we'll send a code.</p>
                <div className="lp-field">
                  <span className="lp-field__icon">✉</span>
                  <input
                    className="lp-field__inp"
                    type="text"
                    placeholder="Email address"
                    value={email}
                    onInput={(e) => setEmail(e.target.value)}
                  />
                </div>
                <button
                  className="lp-btn-primary"
                  onClick={initiateForgotPassword}
                  disabled={fpLoading || !email}
                >
                  {fpLoading ? "Sending…" : "Send code"}
                </button>
                <button className="lp-btn-ghost" onClick={() => { setForgotPassword(false); setEmail(""); }}>
                  Back to login
                </button>
              </>
            )}

            {forgotStep === 2 && (
              <>
                <h2 className="lp-heading">Enter code</h2>
                <p className="lp-sub">We've sent a 6-digit code to <strong>{email}</strong></p>
                <div className="lp-field">
                  <span className="lp-field__icon">#</span>
                  <input
                    className="lp-field__inp"
                    type="text"
                    placeholder="6-digit code"
                    value={code}
                    onInput={(e) => setCode(e.target.value)}
                    maxLength={6}
                  />
                </div>
                <button
                  className="lp-btn-primary"
                  onClick={() => code?.length === 6 && setForgotStep(3)}
                  disabled={code?.length !== 6}
                >
                  Next
                </button>
                <button className="lp-btn-ghost" onClick={() => { setForgotStep(1); setCode(""); }}>
                  Go back
                </button>
              </>
            )}

            {forgotStep === 3 && (
              <>
                <h2 className="lp-heading">New password</h2>
                <p className="lp-sub">Must be at least 6 characters.</p>
                <div className="lp-field">
                  <span className="lp-field__icon">🔒</span>
                  <input
                    className="lp-field__inp"
                    type="password"
                    placeholder="New password"
                    value={newPassword1}
                    onInput={(e) => setNewPassword1(e.target.value)}
                  />
                </div>
                <div className={`lp-strength lp-strength--${newPassword1.length >= 6 ? "ok" : "bad"}`}>
                  <div className="lp-strength__bar" />
                  <span>{newPassword1.length >= 6 ? "Looks good" : "Too short"}</span>
                </div>
                <button
                  className="lp-btn-primary"
                  onClick={() => newPassword1.length >= 6 && setForgotStep(4)}
                  disabled={newPassword1.length < 6}
                >
                  Next
                </button>
                <button className="lp-btn-ghost" onClick={() => { setForgotStep(2); setNewPassword1(""); }}>
                  Go back
                </button>
              </>
            )}

            {forgotStep === 4 && (
              <>
                <h2 className="lp-heading">Confirm password</h2>
                <p className="lp-sub">Re-enter your new password.</p>
                <div className="lp-field">
                  <span className="lp-field__icon">🔒</span>
                  <input
                    className="lp-field__inp"
                    type="password"
                    placeholder="Confirm password"
                    value={newPassword2}
                    onInput={(e) => setNewPassword2(e.target.value)}
                  />
                </div>
                <div className={`lp-strength lp-strength--${newPassword2 === newPassword1 && newPassword2.length >= 6 ? "ok" : "bad"}`}>
                  <div className="lp-strength__bar" />
                  <span>{newPassword2 === newPassword1 && newPassword2.length >= 6 ? "Passwords match" : "Doesn't match"}</span>
                </div>
                <button
                  className="lp-btn-primary"
                  onClick={submitForgotPassword}
                  disabled={newPassword2 !== newPassword1 || newPassword2.length < 6}
                >
                  Reset password
                </button>
                <button className="lp-btn-ghost" onClick={() => { setForgotStep(3); setNewPassword2(""); }}>
                  Go back
                </button>
              </>
            )}
          </div>
        </div>

        {isLoading && (
          <div className="lp-loading-overlay">
            <img src={loadinglogo} alt="Loading" className="lp-loading-img" />
          </div>
        )}
      </div>
    );
  }

  /* ── main login ── */
  return (
    <div className="lp-root">
      <LeftPanel />

      <div className="lp-right">
        <div className="lp-right__inner">
          <img src={logo} alt="Naavi" className="lp-logo" />

          {/* <h2 className="lp-heading">Welcome back</h2> */}
          <p className="lp-sub">Sign in to continue your journey</p>

          {/* toggle */}
          <div className="lp-toggle">
            <button
              className={`lp-toggle__btn ${loginType === "Users" ? "lp-toggle__btn--active" : ""}`}
              onClick={() => setLoginType("Users")}
            >
              Users
            </button>
            <button
              className={`lp-toggle__btn ${loginType === "Accountants" ? "lp-toggle__btn--active" : ""}`}
              onClick={() => setLoginType("Accountants")}
            >
              Partners
            </button>
          </div>

          {passwordResetMsg && (
            <div className="lp-success-msg">✓ {passwordResetMsg}</div>
          )}

          {iserror && (
            <div className="lp-error">
              <img src={info} alt="" />
              Incorrect credentials. Please try again or reset your password.
            </div>
          )}

          {/* email */}
          <div className="lp-field">
            <span className="lp-field__icon lp-field__icon--svg">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <rect x="2" y="4" width="20" height="16" rx="2" />
                <path d="M2 7l10 7 10-7" />
              </svg>
            </span>
            <input
              className="lp-field__inp"
              type="text"
              placeholder="Email address"
              value={email}
              onInput={(e) => { setIsError(false); setEmail(e.target.value); }}
            />
          </div>

          {/* password */}
          <div className="lp-field lp-field--pw">
            <span className="lp-field__icon lp-field__icon--svg">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <rect x="3" y="11" width="18" height="11" rx="2" />
                <path d="M7 11V7a5 5 0 0 1 10 0v4" />
              </svg>
            </span>
            <input
              className="lp-field__inp"
              type={eye ? "text" : "password"}
              placeholder="Password"
              value={password}
              onChange={(e) => { setIsError(false); setPassword(e.target.value); }}
            />
            <img
              src={eye ? eye2 : eye1}
              alt="Toggle password"
              className="lp-field__eye"
              onClick={() => setEye(!eye)}
            />
          </div>

          <button className="lp-forgot" onClick={() => setForgotPassword(true)}>
            Forgot password?
          </button>

          <button
  className="lp-btn-primary"
  onClick={handleLogin}
  disabled={!email || !password}  // ← add this
>
  Sign in
</button>

          <div className="lp-divider">
            <span />
            <p>or</p>
            <span />
          </div>

          <button
            className="lp-btn-register"
            onClick={() => navigate(`/register?role=${loginType}`)}
          >
            <img src={google} alt="Google" />
            Register with email
          </button>
        </div>
      </div>

      {isLoading && (
        <div className="lp-loading-overlay">
          <img src={loadinglogo} alt="Loading" className="lp-loading-img" />
        </div>
      )}
    </div>
  );
};

export default Loginpage;