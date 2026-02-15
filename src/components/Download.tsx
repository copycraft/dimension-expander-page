import React from "react";

export default function Download() {
    const jarUrl = "https://github.com/copycraft/DimensionExpander/releases/download/v1.0/DimensionExpander.jar";

    return (
        <section
            id="download"
            className="container"
            style={{ padding: "6rem 2rem", textAlign: "center" }}
        >
            <h2 style={{ fontSize: "2.5rem", background: "linear-gradient(90deg, #00ffcc, #00ffff)", WebkitBackgroundClip: "text", color: "transparent" }}>
                Download DimensionExpander
            </h2>
            <p style={{ color: "#99ffcc", margin: "1rem 0" }}>Works on Windows, macOS, Linux. Requires Java 17+.</p>
            <a
                className="button-primary glow"
                href={jarUrl}
                style={{
                    backgroundColor: "#000000",
                    color: "#00ffcc",
                    padding: "0.85rem 1.6rem",
                    borderRadius: "12px",
                    fontWeight: 700,
                    textDecoration: "none",
                    boxShadow: "0 0 12px rgba(0,255,204,0.5)"
                }}
            >
                Download DimensionExpander (.jar)
            </a>
            <div style={{ marginTop: "2rem", color: "#99ffcc" }}>
                <p>Run with:</p>
                <code
                    style={{
                        display: "inline-block",
                        marginTop: "0.5rem",
                        background: "#0a0a0a",
                        padding: "0.8rem 1.2rem",
                        borderRadius: "8px",
                        color: "#00ffcc"
                    }}
                >
                    java -jar DimensionExpander-1.0.jar
                </code>
            </div>
        </section>
    );
}
