import { useState } from "react";
import "./App.css";

function App() {
  const [board, setBoard] = useState(Array(9).fill(null));
  const [isXTurn, setIsXTurn] = useState(true);

  const checkWinner = (board) => {
    const lines = [
      [0,1,2],
      [3,4,5],
      [6,7,8],
      [0,3,6],
      [1,4,7],
      [2,5,8],
      [0,4,8],
      [2,4,6]
    ];

    for (let [a, b, c] of lines) {
      if (board[a] && board[a] === board[b] && board[a] === board[c]) {
        return board[a];
      }
    }

    return null;
  };

  const winner = checkWinner(board);
  const isDraw = !winner && board.every((cell) => cell !== null);
  const isGameOver = winner || isDraw;

  const handleClick = (index) => {
    const newBoard = [...board];

    if (newBoard[index] || isGameOver) return;

    newBoard[index] = isXTurn ? "X" : "O";

    setBoard(newBoard);
    setIsXTurn(!isXTurn);
  };

  const restartGame = () => {
    setBoard(Array(9).fill(null));
    setIsXTurn(true);
  };

  return (
    <div className="game">
      <h1>Tic Tac Toe</h1>

      <div className="board">
        {board.map((cell, index) => (
          <button
            key={index}
            className="square"
            onClick={() => handleClick(index)}
            style={{ cursor: isGameOver ? "default" : "pointer" }}
          >
            {cell}
          </button>
        ))}
      </div>

      <h2>
        {winner
          ? `Winner: ${winner}`
          : isDraw
          ? "Game Draw"
          : `Next Player: ${isXTurn ? "X" : "O"}`}
      </h2>

      <button className="restart" onClick={restartGame}>
        Restart Game
      </button>
    </div>
  );
}

export default App;