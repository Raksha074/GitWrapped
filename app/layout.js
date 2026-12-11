
import "./globals.css";

export const metadata = {
  title: "GitWrapped",
  description: "GitHub year-in-review cards for developers",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className="h-full antialiased"
      suppressHydrationWarning
    >
      <body className="min-h-full"
        suppressHydrationWarning
      >{children}</body>
    </html>
  );
}
