import { useState } from "react";
import { FaUser, FaEnvelope, FaLock } from "react-icons/fa";
import api from "../../api/api";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import "./Auth.css";

const Auth = () => {
  const [isLogin, setIsLogin] = useState(true);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [msg, setMsg] = useState("");
  const [err, setErr] = useState("");

  const navigate = useNavigate();
  const { login } = useAuth();

  const resetMessage = () => {
    setMsg("");
    setErr("");
  };

  // handle form submition
  const handleSubmit = async (e) => {
    e.preventDefault();
    resetMessage();

    try {
      if (isLogin) {
        // login karenge
        const res = await api.post("/auth/login", { email, password });
        
        // context me user set karenge - ye real-time update karega navbar me
        login(res.data.user, res.data.token);

        const userRole = res.data.user?.role;
        setMsg("Login Successfull..");

        // agar admin hai to direct admin panel par bhejenge
        if (userRole === "admin") {
          setTimeout(() => navigate("/admin"), 1000);
        } else {
          setTimeout(() => navigate("/dashboard"), 1000);
        }
      } else {
        // register karenge
        const res = await api.post("/auth/register", {
          name,
          email,
          password,
        });

        setMsg("Signup successfull! Please login.");
        setIsLogin(true);
      }
    } catch (error) {
      const message = error.response?.data?.message || "Something went wrong.";
      setErr(message);
    }
  };

  return (
    <main className="auth-page container">
      <div className="auth-card">
        {/* header */}
        <h2 className="auth-title">
          {isLogin ? "Welcome Back" : "Create Account"}
        </h2>
        <p className="auth-subtitle">
          {isLogin
            ? "Login to continue polling."
            : "Sign up to start creating polls."}
        </p>

        {/* alerts */}
        {err && <div className="alert alert-error">{err}</div>}
        {msg && <div className="alert alert-success">{msg}</div>}

        {/* FORM */}
        <form className="auth-form" onSubmit={handleSubmit}>
          {!isLogin && (
            <div className="form-group">
              <label>Name</label>
              <div className="input-wrapper">
                <FaUser className="input-icon" />
                <input
                  type="text"
                  placeholder="Your name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
              </div>
            </div>
          )}

          <div className="form-group">
            <label>Email</label>
            <div className="input-wrapper">
              <FaEnvelope className="input-icon" />
              <input
                type="email"
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
          </div>

          <div className="form-group">
            <label>Password</label>
            <div className="input-wrapper">
              <FaLock className="input-icon" />
              <input
                type="password"
                placeholder="Enter strong password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>
          </div>

          <button className="btn auth-btn" type="submit">
            {isLogin ? "Login" : "Sign Up"}
          </button>
        </form>

        {/* switch link -> login se signup aur signup se login */}
        <p className="switch-text">
          {isLogin ? "Don't have an account?" : "Already have an account?"}{" "}
          <span
            className="switch-link"
            onClick={() => {
              resetMessage();
              setIsLogin(!isLogin);
            }}
          >
            {isLogin ? "Sign Up" : "Login"}
          </span>
        </p>
      </div>
    </main>
  );
};

export default Auth;
