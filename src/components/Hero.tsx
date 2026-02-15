import React from "react";

export default function Hero() {
    return (
        <section
            style={{
                padding: "6rem 2rem",
                textAlign: "center",
                background: "linear-gradient(135deg, #1e3c72, #2a5298)"
            }}
        >
            <h1 style={{ fontSize: "3rem", color: "#00ffcc" }}>DimensionExpander</h1>
            <p style={{ fontSize: "1.2rem", color: "#99ffcc", marginTop: "1rem" }}>
                Start in 1D and expand into 2D! Explore space, particles, and infinite dimensions.
            </p>
            <a
                href="#download"
                className="button-primary glow"
                style={{
                    marginTop: "2rem",
                    display: "inline-block",
                    backgroundColor: "#000000",
                    color: "#00ffcc",
                    padding: "0.85rem 1.6rem",
                    borderRadius: "12px",
                    fontWeight: 700,
                    textDecoration: "none",
                    boxShadow: "0 0 12px rgba(0,255,204,0.5)"
                }}
            >
                Download DimensionExpander
            </a>
        </section>
    );
}
