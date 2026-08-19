import "./globals.css";
import Sidebar from "@/components/Sidebar";
import MobileNav from "@/components/MobileNav";

export const metadata = {
  title: "SnapLedger",
  description: "Receipts, filed while you work.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <div className="app-shell">
          <Sidebar />
          <div className="main-column">{children}</div>
          <MobileNav />
        </div>
      </body>
    </html>
  );
}
