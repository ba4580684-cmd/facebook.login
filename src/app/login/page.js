// import Link from "next/link";

// export default function LoginPage() {
//   return (
//     <main className="login-page">
//       <div className="login-container">

//         <div className="login-info">
//           <h1>facebook</h1>

//           <p>
//             Connect with friends and the world around you.
//           </p>
//         </div>

//         <div className="login-box">

//           <input
//             type="email"
//             placeholder="Email address or phone number"
//           />

//           <input
//             type="password"
//             placeholder="Password"
//           />

//           <button className="login-btn">
//             Log In
//           </button>

//           <Link href="#" className="forgot-password">
//             Forgotten password?
//           </Link>

//           <div className="line"></div>

//           <Link href="/signup" className="create-account">
//             Create new account
//           </Link>

//         </div>

//       </div>
//     </main>
//   );
// }

import LoginForm from "@/components/LoginForm";

export default function LoginPage() {
  return (
    <main className="login-page">
      <div className="login-container">

        <div className="login-info">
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