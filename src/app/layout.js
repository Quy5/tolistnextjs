import "./layout.css";
export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <div className="header"><p>

        </p></div>
        {children}
      </body>
    </html>
  );
}
