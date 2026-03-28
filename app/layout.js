import "./globals.css";

export const metadata = {
  title: "Chat App",
  description: "Simple Chat Application - College Project",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  );
}
