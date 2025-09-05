export const metadata = {
  title: "Security Awareness Training",
  description: "Phishing often comes from a profile with a stolen face. Staff can check it.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body style={{ font: "16px/1.6 system-ui, sans-serif" }}>{children}</body>
    </html>
  );
}
