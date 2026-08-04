

"use client";

import { useState } from "react";
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "../lib/firebase";
import { useRouter } from "next/navigation";

export default function LoginForm() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();

    setError("");
    setLoading(true);

    try {
      await signInWithEmailAndPassword(
        auth,
        email.trim(),
        password
      );

      setEmail("");
      setPassword("");

      router.push("/welcome");
    } catch (error) {
      console.error(error);

      if (error.code === "auth/invalid-credential") {
        setError("Invalid email or password.");
      } else if (error.code === "auth/invalid-email") {
        setError("Invalid email address.");
      } else if (error.code === "auth/user-disabled") {
        setError("This account has been disabled.");
      } else {
        setError(error.message);
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleLogin} className="login-box">

      <input
        type="email"
        placeholder="Email address or phone number"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        required
      />

      <input
        type="password"
        placeholder="Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        required
      />

      {error && (
        <p className="login-error">
          {error}
        </p>
      )}

      <button
        type="submit"
        className="login-btn"
        disabled={loading}
      >
        {/* ternary operator */}
        {loading ? "Logging in..." : "Log In"}
      </button>

      <a href="#" className="forgot-password">
        Forgotten password?
      </a>

      <div className="line"></div>

      <a href="/signup" className="create-account">
        Create new account
      </a>

    </form>
  );
}