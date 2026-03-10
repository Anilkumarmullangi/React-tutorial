import React, { useState } from "react";

const DoubleClickExample = () => {
  const [number, setNumber] = useState(0);

  const handleDoubleClick = () => {
    setNumber(number + 5);
  };

  return (
    <div>
      <h1>{number}</h1>
      <button onDoubleClick={handleDoubleClick}>
        Double Click Me
      </button>
    </div>
  );
};

export default DoubleClickExample;