
import { useState } from "react";

const winningCombos = [
  [0,1,2],[3,4,5],[6,7,8],
  [0,3,6],[1,4,7],[2,5,8],
  [0,4,8],[2,4,6]
];

export default function App() {
  const [board, setBoard] = useState(Array(9).fill(null));
  const [xTurn, setXTurn] = useState(true);

  const winner = calculateWinner(board);

  function handleClick(i) {
    if (board[i] || winner) return;
    const newBoard = board.slice();
    newBoard[i] = xTurn ? "X" : "O";
    setBoard(newBoard);
    setXTurn(!xTurn);
  }

  function resetGame() {
    setBoard(Array(9).fill(null));
    setXTurn(true);
  }

  return (
    <div className="container">
      <h1>Tic Tac Toe</h1>
      <div className="status">
        {winner ? `Winner: ${winner}` : `Turn: ${xTurn ? "X" : "O"}`}
      </div>
      <div className="board">
        {board.map((val, i) => (
          <button key={i} className="cell" onClick={() => handleClick(i)}>
            {val}
          </button>
        ))}
      </div>
      <button className="reset" onClick={resetGame}>Restart</button>
    </div>
  );
}

function calculateWinner(board) {
  for (let combo of winningCombos) {
    const [a,b,c] = combo;
    if (board[a] && board[a] === board[b] && board[a] === board[c]) {
      return board[a];
    }
  }
  return null;
}
