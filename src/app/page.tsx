import React from "react";

const HomePage = () => {
  return (
    <div>
      <h1 style={{ fontSize: "42px" }}>✈️ Welcome to International Airport</h1>

      <img
        src="/airport.jpg"
        alt="International Airport"
        width={400}
        style={{
          marginTop: "20px",
          borderRadius: "12px",
          boxShadow: "0 6px 15px rgba(0,0,0,0.3)",
        }}
      />

      <section style={{ marginTop: "30px" }}>
        <h2>🌍 About Our Airport</h2>
        <p style={{ fontSize: "18px" }}>
          International Airport is a global hub, connecting millions of passengers 
          worldwide with comfort and security. We offer premium lounges, duty-free 
          shopping, and advanced facilities.
        </p>
      </section>
    </div>
  );
};

export default HomePage;
