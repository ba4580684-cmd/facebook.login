
import SignupForm from "@/components/SignupForm";

export default function SignupPage() {
  return (
    <main className="signup-page">
      <div className="signup-container">

        <div className="signup-info">

          <div className="project-logo">
            <span>F</span>
            <span>L</span>
          </div>

          <h1>facebook</h1>

          <p>
            Create an account and connect with friends and the world around you.
          </p>

        </div>

        <SignupForm />

      </div>
    </main>
  );
}