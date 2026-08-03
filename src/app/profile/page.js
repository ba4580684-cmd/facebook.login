"use client";

import { useEffect, useState } from "react";
import { onAuthStateChanged, signOut } from "firebase/auth";
import { auth } from "../../lib/firebase";
import { useRouter } from "next/navigation";

export default function ProfilePage() {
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

  if (loading) {
    return (
      <div className="profile-loading">
        <h2>Loading Profile...</h2>
      </div>
    );
  }

  return (
    <main className="profile-page">

      <nav className="profile-navbar">

        <div className="profile-logo">
          MyApp
        </div>

        <div className="profile-nav-buttons">

          <button
            onClick={() => router.push("/dashboard")}
            className="profile-back-button"
          >
            Dashboard
          </button>

          <button
            onClick={handleLogout}
            className="profile-logout-button"
          >
            Logout
          </button>

        </div>

      </nav>

      <section className="profile-content">

        <div className="profile-card">

          <div className="profile-avatar">
            👤
          </div>

          <h1>My Profile</h1>

          <p className="profile-subtitle">
            Manage your account information
          </p>

          <div className="profile-information">

            <div className="profile-info-item">
              <span>Email Address</span>

              <strong>
                {user?.email}
              </strong>
            </div>

            <div className="profile-info-item">
              <span>User ID</span>

              <strong>
                {user?.uid}
              </strong>
            </div>

            <div className="profile-info-item">
              <span>Email Verification</span>

              <strong>
                {user?.emailVerified
                  ? "Verified"
                  : "Not Verified"}
              </strong>
            </div>

          </div>

          <div className="profile-actions">

            <button
              onClick={() => router.push("/dashboard")}
              className="profile-dashboard-button"
            >
              Back to Dashboard
            </button>

            <button
              onClick={() => router.push("/documentation")}
              className="profile-documentation-button"
            >
              Documentation
            </button>

          </div>

        </div>

      </section>

    </main>
  );
}