import { useState } from "react";
export default function LudoBoard() {
  let [moves, setMoves] = useState({ Blue: 0, Red: 0, Yellow: 0, Green: 0 });

  let updateBlue = () => {
    console.log(`move.blue=${moves.Blue}`);
    setMoves((prevmoves) => {
      return { ...prevmoves, Blue: prevmoves.Blue + 1 };
    });
  };

  let updateRed = () => {
    console.log(`move.Red=${moves.Red}`);
    setMoves((prevmoves) => {
      return { ...prevmoves, Red: prevmoves.Red + 1 };
    });
  };
  let updateYelllow = () => {
    console.log(`move.Yellow=${moves.Yellow}`);
    setMoves((prevmoves) => {
      return { ...prevmoves, Yellow: prevmoves.Yellow + 1 };
    });
  };

  let updateGreen = () => {
    console.log(`move.Green=${moves.Green}`);
    setMoves((prevmoves) => {
      return { ...prevmoves, Green: prevmoves.Green + 1 };
    });
  };
  return (
    <div>
      <p>Game Begin!</p>
      <div className="Board">
        <p>Blue Moves={moves.Blue}</p>
        <button
          style={{ backgroundColor: "blue", color: "black" }}
          onClick={updateBlue}
        >
          +1
        </button>
        <p>Red Moves={moves.Red}</p>
        <button
          style={{ backgroundColor: "red", color: "black" }}
          onClick={updateRed}
        >
          +1
        </button>
        <p>Yellow Moves={moves.Yellow}</p>
        <button
          style={{ backgroundColor: "yellow", color: "black" }}
          onClick={updateYelllow}
        >
          +1
        </button>
        <p>Green Moves={moves.Green}</p>
        <button
          style={{ backgroundColor: "green", color: "black" }}
          onClick={updateGreen}
        >
          +1
        </button>
      </div>
    </div>
  );
}
