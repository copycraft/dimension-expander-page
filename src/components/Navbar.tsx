import React from "react";

export default function Navbar() {
    return (
        <nav
            className="container"
            style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                position: "sticky",
                top: 0,
                background: "rgba(0,0,0,0.8)",
                backdropFilter: "blur(10px)",
                zIndex: 1000,
                padding: "1rem"
            }}
        >
            <h2 style={{ background: "linear-gradient(90deg, #00ffcc, #00ffff)", WebkitBackgroundClip: "text", color: "transparent" }}>
                DimensionExpander
            </h2>
            <div style={{ display: "flex", gap: "2rem" }}>
                <a href="#features" style={{ color: "#ffffff", textDecoration: "none" }}>Features</a>
                <a href="#download" style={{ color: "#ffffff", textDecoration: "none" }}>Download</a>
            </div>
        </nav>
    );
}
