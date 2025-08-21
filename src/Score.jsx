import React, { useState } from "react";

function Score({ team }) {
  const [points, setPoints] = useState(0);

  function handleClick() {
    if (points < 9) {
      setPoints(points + 1);
    }
  }
  function handleClick2() {
    if (points > 0) {
      setPoints(points - 1);
    }
  }
  return (
    <div>
      <h1>Skóre {team}</h1>
      {points}
      <br></br>
      <br></br>
      <button onClick={handleClick}>+</button>
      <button onClick={handleClick2}>-</button>
    </div>
  );
}

export default Score;
