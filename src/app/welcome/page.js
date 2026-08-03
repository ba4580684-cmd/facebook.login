
"use client";

import { useEffect, useState } from "react";
import { onAuthStateChanged, signOut } from "firebase/auth";
import { auth } from "../../lib/firebase";
import { useRouter } from "next/navigation";

export default function WelcomePage() {
  const router = useRouter();

  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      if (currentUser) {
        setUser(currentUser);
      } else {
        router.push("/login");
      }

      setLoading(false);
    });

    return () => unsubscribe();
  }, [router]);

  const handleLogout = async () => {
    try {
      await signOut(auth);
      router.push("/login");
    } catch (error) {
      console.error("Logout error:", error);
    }
  };

  const handleGetStarted = () => {
    router.push("/dashboard");
  };

  const handleDocumentation = () => {
    router.push("/documentation");
  };

  if (loading) {
    return (
      <div className="welcome-loading">
        <h2>Loading...</h2>
      </div>
    );
  }

  return (
    <main className="welcome-page">

      <nav className="welcome-navbar">

        <div className="logo">
          MyApp
        </div>

        <button
          onClick={handleLogout}
          className="logout-button"
        >
          Logout
        </button>

      </nav>

      <section className="welcome-content">

        <div className="welcome-card">

          <div className="welcome-icon">
            👋
          </div>

          <h1>
            Welcome!
          </h1>

          <p className="welcome-message">
            You have successfully logged in to your account.
          </p>

          {user && (
            <div className="user-email">

              <span>
                Logged in as
              </span>

              <strong>
                {user.email}
              </strong>

            </div>
          )}

          <div className="welcome-buttons">

            <button
              className="get-started-button"
              onClick={handleGetStarted}
            >
              Get Started
            </button>

            <button
              className="documentation-button"
              onClick={handleDocumentation}
            >
              Documentation
            </button>

          </div>

        </div>

      </section>

    </main>
  );
}