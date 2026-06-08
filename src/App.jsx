import React, { useState, useRef } from "react";
import "./App.css";

function App() {
  const containerRef = useRef(null);
  const [points, setPoints] = useState([]);

  const pointerSize = 100;

  const handleClick = (e) => {
    const rect = containerRef.current.getBoundingClientRect();

    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    setPoints((prev) => [...prev, { x, y }]);
  };

  const maskImage = points.length
    ? points
        .map(
          (p) => `
        radial-gradient(
          circle ${pointerSize}px at ${p.x}px ${p.y}px,
          black ${pointerSize * 0.6}px,
          transparent ${pointerSize}px
        )
      `
        )
        .join(",")
    : "none";

  return (
    <div className="app">

      {/* HERO VIDEO SECTION */}
      <div className="video-section">

        <video
          className="top-video"
          autoPlay
          muted
          loop
          playsInline
        >
          <source src="/ferrari-video.mp4" type="video/mp4" />
        </video>

        <div className="hero-text">
          FERRARI F1
        </div>

      </div>

      <div className="section">
  <h1>TIMELINE 2026</h1>

  <div className="timeline-item">
    <h2>Australia GP — March 8, 2026</h2>
    <p>
      Charles Leclerc-P3,
      Lewis Hamilton-P4
     
    </p>
  </div>

  <div className="timeline-item">
    <h2>Chinese GP — March 15, 2026</h2>
    <p>
      Charles Leclerc-P4,
      Lewis Hamilton-P3
    </p>
  </div>

  <div className="timeline-item">
    <h2>Japanese GP — March 29, 2026</h2>
    <p>
      Charles Leclerc-P3,
      Lewis Hamilton-P6
    </p>
  </div>

  <div className="timeline-item">
    <h2>Miami GP — May 3, 2026</h2>
    <p>
      Charles Leclerc-P8,
      Lewis Hamilton-P6
    </p>
  </div>

  <div className="timeline-item">
    <h2>Canadian GP — May 24, 2026</h2>
    <p>
      Charles Leclerc-P4,
      Lewis Hamilton-P2
    </p>
  </div>

  <div className="timeline-item">
    <h2>Monaco GP — June 7, 2026</h2>
    <p>
      Charles Leclerc-DNE,
      Lewis Hamilton-P2
    </p>
  </div>
</div>

      <div className="section">
  <h1>DRIVERS</h1>

  <div className="driver-card">
    <h2>CHARLES LECLERC</h2>

    <p>
      Born in Monaco, Charles Leclerc joined Ferrari in 2019 and has
      become one of the fastest qualifying drivers in Formula 1.
      Known for his raw speed and aggressive driving style, he is a
      multiple Grand Prix winner and a fan favorite throughout the
      Ferrari community.
    </p>

    <p>
      In 2026, Leclerc has consistently scored points and currently
      sits among the championship contenders while helping Ferrari
      battle for second place in the Constructors' Championship.
    </p>
  </div>

  <div className="driver-card">
    <h2>LEWIS HAMILTON</h2>

    <p>
      Lewis Hamilton is a seven-time Formula 1 World Champion and one
      of the most successful drivers in motorsport history. After
      moving to Ferrari, he brought decades of experience and over one
      hundred Grand Prix victories to the team.
    </p>

    <p>
      Hamilton has enjoyed a strong 2026 season, earning multiple
      podium finishes including second place in Canada and Monaco. He
      currently sits second in the Drivers' Championship and continues
      his pursuit of a first Ferrari victory.
    </p>
  </div>
</div>

      {/* OVERLAY SECTION */}
      <div
        className="image-container"
        ref={containerRef}
        onClick={handleClick}
      >
        <img
          src="/williams_car_base.png"
          alt="Base"
          className="base-image"
        />

        <img
          src="/williams_car_overlay.png"
          alt="Overlay"
          className="overlay-image"
          style={{
            WebkitMaskImage: maskImage,
            maskImage: maskImage,
          }}
        />

        <div className="ferrari-text">
          Ferrari
        </div>
      </div>

      <div style={{ height: "300px" }} />

    </div>
  );
}

export default App;