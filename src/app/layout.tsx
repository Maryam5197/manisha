import React from "react";

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body
        style={{
          margin: 0,
          fontFamily: "Verdana, sans-serif",
          backgroundColor: "#f4f6f8",
          color: "#2c3e50",
        }}
      >
        {/* Page Content */}
        <main style={{ padding: "50px" }}>{children}</main>

        {/* Footer */}
        <footer
          style={{
            backgroundColor: "#2c3e50",
            color: "#ecf0f1",
            textAlign: "center",
            padding: "20px",
            marginTop: "50px",
          }}
        >
          <p>© 2025 International Airport. All Rights Reserved.</p>
        </footer>
      </body>
    </html>
  );
}
