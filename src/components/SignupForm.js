// "use client";

// import { useState } from "react";
// import { createUserWithEmailAndPassword } from "firebase/auth";
// import { auth } from "../lib/firebase";
// import { useRouter } from "next/navigation";

// export default function SignupForm() {
//   const router = useRouter();

//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");

//   const handleSignup = async (e) => {
//     e.preventDefault();

//     try {
//       await createUserWithEmailAndPassword(auth, email, password);

//       alert("Account Created Successfully!");

//       setEmail("");
//       setPassword("");

//       router.push("/login");
//     } catch (error) {
//       alert(error.message);
//     }
//   };

//   return (
//     <form onSubmit={handleSignup} className="signup-box">

//       <h2>Create New Account</h2>

//       <input
//         type="email"
//         placeholder="Email Address"
//         value={email}
//         onChange={(e) => setEmail(e.target.value)}
//       />

//       <input
//         type="password"
//         placeholder="Password"
//         value={password}
//         onChange={(e) => setPassword(e.target.value)}
//       />

//       <button type="submit" className="signup-submit">
//         Sign Up
//       </button>

//     </form>
//   );
// }


"use client";

import { useState } from "react";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { auth } from "../lib/firebase";
import { useRouter } from "next/navigation";

export default function SignupForm() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSignup = async (e) => {
    e.preventDefault();

    setError("");
    setLoading(true);

    try {
      const userCredential = await createUserWithEmailAndPassword(
        auth,
        email.trim(),
        password
      );

      console.log("Account created:", userCredential.user);

      setEmail("");
      setPassword("");

      alert("Account created successfully!");

      router.push("/login");
    } catch (error) {
      console.error("Firebase Error Code:", error.code);
      console.error("Firebase Error Message:", error.message);

      if (error.code === "auth/email-already-in-use") {
        setError("This email is already registered.");
      } else if (error.code === "auth/invalid-email") {
        setError("Please enter a valid email address.");
      } else if (error.code === "auth/weak-password") {
        setError("Password must be at least 6 characters.");
      } else {
        setError(error.message);
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSignup} className="signup-box">

      <h2>Create New Account</h2>

      <p className="signup-subtitle">
        It's quick and easy.
      </p>

      <div className="signup-line"></div>

      <input
        type="email"
        placeholder="Email address"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        required
      />

      <input
        type="password"
        placeholder="New password"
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
        className="signup-submit"
        disabled={loading}
      >
        {loading ? "Creating account..." : "Sign Up"}
      </button>

      <a href="/login" className="back-login">
        Already have an account?
      </a>

    </form>
  );
}