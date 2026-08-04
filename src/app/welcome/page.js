
"use client";

import { useEffect, useState } from "react";
import { onAuthStateChanged, signOut } from "firebase/auth";
import { auth } from "../../lib/firebase";
import { useRouter } from "next/navigation";

export default function WelcomePage() {
  const router = useRouter();

  const [user, setUser] = useState(null);
  const [checkingAuth, setCheckingAuth] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      if (!currentUser) {
        // Login نہ ہونے کی صورت میں فوراً login page پر بھیجو
        router.replace("/login");
        return;
      }

      // User login ہے
      setUser(currentUser);
      setCheckingAuth(false);
    });

    return () => unsubscribe();
  }, [router]);

  const handleLogout = async () => {
    try {
      await signOut(auth);
      router.replace("/login");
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

  // Firebase جب تک فیصلہ نہ کرے، Welcome page بالکل render نہ کرو
  if (checkingAuth) {
    return null;
  }

  // extra protection
  if (!user) {
    return null;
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