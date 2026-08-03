import "./globals.css";

export const metadata = {
  title: "Facebook Login",
  description: "Authentication Form",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}