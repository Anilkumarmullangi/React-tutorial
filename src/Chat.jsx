import React, { useState, useEffect } from "react";

/* -------- Resize Component -------- */
export const Resize = () => {
  const [screenSize, setScreenSize] = useState({
    width: window.innerWidth,
    height: window.innerHeight,
  });

  const updateScreenSize = () => {
    setScreenSize({
      width: window.innerWidth,
      height: window.innerHeight,
    });
  };

  useEffect(() => {
    window.addEventListener("resize", updateScreenSize);

    return () => {
      window.removeEventListener("resize", updateScreenSize);
    };
  }, []);

  return (
    <div>
      <h1>Screen Size Example</h1>
      <p>Resize the window to see the screen size</p>
      <p style={{ color: "blue" }}>Width: {screenSize.width}px</p>
      <p style={{ color: "gray" }}>Height: {screenSize.height}px</p>
    </div>
  );
};

/* -------- Chat Component -------- */
const Chat = () => {
  return (
    <div>
      <h2>Chat Component</h2>
    </div>
  );
};

export default Chat;