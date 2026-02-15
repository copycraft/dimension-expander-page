import React from "react";

export default function Features() {
    const featureList = [
        "Start in 1D, expand into 2D",
        "Dynamic particle system",
        "Interactive dimensions",
        "Procedurally generated challenges"
    ];

    return (
        <section id="features" className="container" style={{ padding: "4rem 2rem" }}>
            <h2 style={{ fontSize: "2.5rem", textAlign: "center", background: "linear-gradient(90deg, #00ffcc, #00ffff)", WebkitBackgroundClip: "text", color: "transparent" }}>
                Features
            </h2>
            <div
                style={{
                    display: "grid",
                    gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
                    gap: "2rem",
                    marginTop: "2rem"
                }}
            >
                {featureList.map((feature, i) => (
                    <div
                        key={i}
                        style={{
                            background: "#0a0a0a",
                            padding: "2rem",
                            borderRadius: "12px",
                            color: "#ffffff",
                            width: "100%",
                            boxShadow: "0 8px 30px rgba(0, 255, 204, 0.15)"
                        }}
                    >
                        {feature}
                    </div>
                ))}
            </div>
        </section>
    );
}
