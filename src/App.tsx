import React from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Features from "./components/Features";
import Download from "./components/Download";
import "./index.css";

// Particle background (dots moving like particles)
function ParticleBackground() {
    const particleCount = 50;
    const particles = Array.from({ length: particleCount }, (_, i) => (
        <div key={i} className="particle" />
    ));
    return <div className="particle-background">{particles}</div>;
}

export default function App() {
    return (
        <div style={{ position: "relative", overflow: "hidden" }}>
            <ParticleBackground />
            <Navbar />
            <Hero />
            <Features />
            <Download />
        </div>
    );
}
