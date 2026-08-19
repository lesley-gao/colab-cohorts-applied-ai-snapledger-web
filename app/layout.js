import "./globals.css";

export const metadata = {
  title: "SnapLedger",
  description: "Receipts, filed while you work.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
