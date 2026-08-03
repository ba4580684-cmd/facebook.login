// import Link from "next/link";

// export default function SignupPage() {
//   return (
//     <main className="signup-page">
//       <div className="signup-container">

//         <div className="signup-info">
//           <h1>facebook</h1>

//           <p>
//             Create an account and connect with friends and the world around you.
//           </p>
//         </div>

//         <div className="signup-box">

//           <h2>Create a new account</h2>

//           <p className="signup-subtitle">
//             It's quick and easy.
//           </p>

//           <div className="signup-line"></div>

//           <input
//             type="text"
//             placeholder="First name"
//           />

//           <input
//             type="text"
//             placeholder="Last name"
//           />

//           <input
//             type="email"
//             placeholder="Email address"
//           />

//           <input
//             type="password"
//             placeholder="New password"
//           />

//           <button className="signup-submit">
//             Sign Up
//           </button>

//           <Link href="/login" className="back-login">
//             Already have an account?
//           </Link>

//         </div>

//       </div>
//     </main>
//   );
// }


import SignupForm from "@/components/SignupForm";

export default function SignupPage() {
  return (
    <main className="signup-page">
      <div className="signup-container">

        <div className="signup-info">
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