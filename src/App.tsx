import React, { useState } from "react";

type Frame = {
  id: string;
  x: number; // meters from shallow end
  y: number; // meters from north wall
  width: number; // meters (N–S)
  height: number; // meters (vertical)
  depth: number; // meters (E–W spacing)
  color: string;
};

const App = () => {
  const poolWidth = 3;
  const poolLength = 6;
  const shallowDepth = 1.2;
  const deepDepth = 1.7;
  const camber = 0.01;

  const framePositions = [0.2, 0.5, 0.85];
  const frameVerticalHeight = [0.96, 0.96, 0.96];

  const stepFrames = [
    { id: "step1", x: 0.2 },
    { id: "step2", x: 0.5 },
    { id: "step3", x: 0.85 },
  ];

  const frames: Frame[] = framePositions.map((pos, i) => ({
    id: `frame${i}`,
    x: pos,
    y: 0,
    width: poolWidth,
    height: frameVerticalHeight[i],
    depth: 0.016,
    color: "grey",
  }));

  const [rotation, setRotation] = useState(0);
  const rotateLeft = () => setRotation(rotation - 15);
  const rotateRight = () => setRotation(rotation + 15);

  return (
    <div style={{ padding: "20px" }}>
      <h1>Fiberglass Pool Frame Visualization</h1>
      <div style={{ marginBottom: "10px" }}>
        <button onClick={rotateLeft}>Rotate Left</button>
        <button onClick={rotateRight}>Rotate Right</button>
      </div>
      <div
        style={{
          width: "800px",
          height: "600px",
          border: "1px solid #000",
          perspective: "800px",
          position: "relative",
          background: "#a0d8f1",
          overflow: "hidden",
        }}
      >
        {/* Floor camber */}
        <div
          style={{
            position: "absolute",
            bottom: 0,
            left: 0,
            width: "100%",
            height: `${(shallowDepth + camber) * 100}px`,
            background: "#deb887",
            transform: `rotateY(${rotation}deg)`,
            transformOrigin: "center bottom",
          }}
        />
        {/* Ring frames */}
        {frames.map((f) => (
          <div
            key={f.id}
            style={{
              position: "absolute",
              bottom: 0,
              left: `${(f.x / poolLength) * 100}%`,
              width: `${(f.width / poolWidth) * 100}%`,
              height: `${f.height * 100}px`,
              border: `2px solid ${f.color}`,
              background: f.color + "55",
              transform: `rotateY(${rotation}deg)`,
              transformOrigin: "center bottom",
            }}
          />
        ))}
        {/* Step frames */}
        {stepFrames.map((s) => (
          <div
            key={s.id}
            style={{
              position: "absolute",
              bottom: 0,
              left: `${(s.x / poolLength) * 100}%`,
              width: `${(0.9 / poolWidth) * 100}%`,
              height: `${0.32 * 100}px`,
              border: "2px dashed red",
              background: "red55",
              transform: `rotateY(${rotation}deg)`,
              transformOrigin: "center bottom",
            }}
          />
        ))}
      </div>
    </div>
  );
};

export default App;