"use client";

import { useRouter } from "next/navigation";

export default function DocumentationPage() {
  const router = useRouter();

  return (
    <main className="documentation-page">

      <nav className="documentation-navbar">
        <div className="documentation-logo">
          MyApp
        </div>

        <button
          onClick={() => router.push("/welcome")}
          className="back-button"
        >
          ← Back
        </button>
      </nav>

      <section className="documentation-content">

        <div className="documentation-header">
          <span>📚 Documentation</span>

          <h1>Learn How MyApp Works</h1>

          <p>
            Learn the basics of this authentication application
            and understand how each part works.
          </p>
        </div>

        <div className="documentation-grid">

          <article className="documentation-card">
            <div className="doc-icon">👤</div>

            <h2>Signup</h2>

            <p>
              Create a new account using your email address
              and password.
            </p>
          </article>

          <article className="documentation-card">
            <div className="doc-icon">🔐</div>

            <h2>Login</h2>

            <p>
              Firebase Authentication verifies your email
              and password when you log in.
            </p>
          </article>

          <article className="documentation-card">
            <div className="doc-icon">🔥</div>

            <h2>Firebase</h2>

            <p>
              Firebase handles user authentication and
              manages the authentication session.
            </p>
          </article>

          <article className="documentation-card">
            <div className="doc-icon">🚪</div>

            <h2>Logout</h2>

            <p>
              Logout ends the current authentication session
              and takes you back to the login page.
            </p>
          </article>

        </div>

        <div className="folder-section">

          <h2>📁 Project Structure</h2>

          <pre>
{`src/
│
├── app/
│   ├── login/
│   │   └── page.js
│   │
│   ├── signup/
│   │   └── page.js
│   │
│   ├── welcome/
│   │   └── page.js
│   │
│   ├── dashboard/
│   │   └── page.js
│   │
│   └── documentation/
│       └── page.js
│
├── components/
│   ├── LoginForm.js
│   └── SignupForm.js
│
└── lib/
    └── firebase.js`}
          </pre>

        </div>

        <div className="learning-section">

          <h2>🚀 What You Can Learn Next</h2>

          <div className="learning-list">
            <p>✅ Firebase Authentication</p>
            <p>✅ Next.js App Router</p>
            <p>✅ React Components</p>
            <p>✅ Firestore Database</p>
            <p>✅ Protected Pages</p>
            <p>✅ User Profile</p>
          </div>

        </div>

      </section>

    </main>
  );
}