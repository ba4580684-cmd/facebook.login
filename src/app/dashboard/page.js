// "use client";

// import { useEffect, useState } from "react";
// import { onAuthStateChanged, signOut } from "firebase/auth";
// import { auth } from "../../lib/firebase";
// import { useRouter } from "next/navigation";

// export default function DashboardPage() {
//   const router = useRouter();
//   const [user, setUser] = useState(null);
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
//       if (currentUser) {
//         setUser(currentUser);
//       } else {
//         router.push("/login");
//       }

//       setLoading(false);
//     });

//     return () => unsubscribe();
//   }, [router]);

//   const handleLogout = async () => {
//     await signOut(auth);
//     router.push("/login");
//   };

//   if (loading) {
//     return (
//       <div className="dashboard-loading">
//         <h2>Loading Dashboard...</h2>
//       </div>
//     );
//   }

//   return (
//     <main className="dashboard-page">

//       <nav className="dashboard-navbar">
//         <div className="dashboard-logo">
//           MyApp
//         </div>

//         <button
//           onClick={handleLogout}
//           className="dashboard-logout"
//         >
//           Logout
//         </button>
//       </nav>

//       <section className="dashboard-content">

//         <div className="dashboard-header">
//           <h1>Welcome back 👋</h1>

//           {user && (
//             <p>
//               You are logged in as{" "}
//               <strong>{user.email}</strong>
//             </p>
//           )}
//         </div>

//         <div className="dashboard-grid">

//           <div className="dashboard-card">
//             <div className="card-icon">👤</div>
//             <h2>Profile</h2>
//             <p>
//               View and manage your account information.
//             </p>

//             <button   onClick={() => router.push("/profile")}>
//               View Profile
//             </button>
//           </div>

//           <div className="dashboard-card">
//             <div className="card-icon">📚</div>
//             <h2>Documentation</h2>
//             <p>
//               Learn more about this application.
//             </p>

//             <button
//               onClick={() => router.push("/documentation")}
//             >
//               Read Documentation
//             </button>
//           </div>

//           <div className="dashboard-card">
//             <div className="card-icon">⚙️</div>
//             <h2>Settings</h2>
//             <p>
//               Manage your account settings.
//             </p>

//             <button>
//               Settings
//             </button>
//           </div>

//         </div>

//       </section>
//     </main>
//   );
// }

"use client";

import { useEffect, useState } from "react";
import { onAuthStateChanged, signOut } from "firebase/auth";
import { auth } from "../../lib/firebase";
import { useRouter } from "next/navigation";

export default function DashboardPage() {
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
    await signOut(auth);
    router.push("/login");
  };

  if (loading) {
    return (
      <div className="dashboard-loading">
        <h2>Loading Dashboard...</h2>
      </div>
    );
  }

  return (
    <main className="dashboard-page">

      <nav className="dashboard-navbar">
        <div className="dashboard-logo">
          MyApp
        </div>

        <button
          onClick={handleLogout}
          className="dashboard-logout"
        >
          Logout
        </button>
      </nav>

      <section className="dashboard-content">

        <div className="dashboard-header">
          <h1>Welcome back 👋</h1>

          {user && (
            <p>
              You are logged in as{" "}
              <strong>{user.email}</strong>
            </p>
          )}
        </div>

        <div className="dashboard-grid">

          <div className="dashboard-card">
            <div className="card-icon">👤</div>

            <h2>Profile</h2>

            <p>
              View and manage your account information.
            </p>

            <button
              onClick={() => router.push("/profile")}
            >
              View Profile
            </button>
          </div>


          <div className="dashboard-card">
            <div className="card-icon">📚</div>

            <h2>Documentation</h2>

            <p>
              Learn more about this application.
            </p>

            <button
              onClick={() => router.push("/documentation")}
            >
              Read Documentation
            </button>
          </div>


          <div className="dashboard-card">
            <div className="card-icon">⚙️</div>

            <h2>Settings</h2>

            <p>
              Manage your account settings.
            </p>

            <button>
              Settings
            </button>
          </div>


          {/* AI Assistant Card */}
          <div className="dashboard-card">
            <div className="card-icon">🤖</div>

            <h2>AI Assistant</h2>

            <p>
              Ask questions and get answers from AI.
            </p>

            <button
              onClick={() => router.push("/chat")}
            >
              Open AI Assistant
            </button>
          </div>

        </div>

      </section>
    </main>
  );
}