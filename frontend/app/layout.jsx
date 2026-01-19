import "../styles/globals.css";
import Navbar from "../components/Navbar";

export default function RootLayout({ children }) {
  return (
    <html>
      <body>
        <Navbar />
        <main className="p-6 bg-gray-100 min-h-screen">{children}</main>
      </body>
    </html>
  );
}