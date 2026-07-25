import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useToast } from "../context/ToastContext";
import styles from "./AuthPages.module.scss";

function AuthCard({ mode }) {
  const isRegister = mode === "register";
  const { login, register, loading, authError } = useAuth();
  const { notify } = useToast();
  const navigate = useNavigate();
  const [form, setForm] = useState({ username: "", email: "", password: "", role: "user" });

  const submit = async (event) => {
    event.preventDefault();
    try {
      const user = isRegister ? await register(form) : await login({ email: form.email, password: form.password });
      notify(isRegister ? "Account created. Welcome in." : "Logged in successfully.", "success");
      navigate(user.role === "admin" ? "/dashboard/admin" : user.role === "artist" ? "/dashboard/artist" : "/home");
    } catch {
      notify("Authentication failed. Check the form and try again.", "error");
    }
  };

  return (
    <section className={styles.auth}>
      <form onSubmit={submit} className={styles.card}>
        <Link to="/" className={styles.brand}>Spotify Premium</Link>
        <h1>{isRegister ? "Create your account" : "Welcome back"}</h1>
        {isRegister && <input placeholder="Username" value={form.username} onChange={(e) => setForm({ ...form, username: e.target.value })} required />}
        <input placeholder="Email" type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} required />
        <input placeholder="Password" type="password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} required />
        {isRegister && <select value={form.role} onChange={(e) => setForm({ ...form, role: e.target.value })}><option value="user">Listener</option><option value="artist">Artist</option><option value="admin">Admin</option></select>}
        {authError && <p className={styles.error}>{authError}</p>}
        <button disabled={loading}>{loading ? "Please wait" : isRegister ? "Register" : "Login"}</button>
        <small>{isRegister ? "Already listening?" : "New here?"} <Link to={isRegister ? "/login" : "/register"}>{isRegister ? "Login" : "Register"}</Link></small>
        <Link to="/forgot-password">Forgot password?</Link>
      </form>
    </section>
  );
}

export const Login = () => <AuthCard mode="login" />;
export const Register = () => <AuthCard mode="register" />;
export const ForgotPassword = () => <section className={styles.auth}><div className={styles.card}><h1>Password recovery</h1><p>This backend does not expose a password reset endpoint yet.</p><Link to="/login">Back to login</Link></div></section>;
