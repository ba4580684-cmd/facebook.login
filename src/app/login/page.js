
import LoginForm from "@/components/LoginForm";

export default function LoginPage() {
  return (
    <main className="login-page">
      <div className="login-container">

        <div className="login-info">

          <div className="project-logo">
            <span>F</span>
            <span>L</span>
          </div>

          <h1>facebook</h1>

          <p>
            Connect with friends and the world around you.
          </p>

        </div>

        <LoginForm />

      </div>
    </main>
  );
}