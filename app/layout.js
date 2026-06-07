import "./globals.css";

export const metadata = {
  title: "Proyecto Multilógico | Portfolio Dvi",
  description: "Calculadora, clima, juegos y más en Next.js",
};

export default function RootLayout({ children }) {
  return (
    <html>
      <body className="min-h-full">{children}</body>
    </html>
  );
}
