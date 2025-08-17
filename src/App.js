import React, { useState } from "react";

function TicTacToe() {
  const [board, setBoard] = useState(Array(9).fill(null));
  const [isXTurn, setIsXTurn] = useState(true);

  const handleClick = (index) => {
    if (board[index] || checkWinner()) return;

    const newBoard = [...board];
    newBoard[index] = isXTurn ? "X" : "O";
    setBoard(newBoard);
    setIsXTurn(!isXTurn);
  };

  const checkWinner = () => {
    const winningCombinations = [
      [0, 1, 2],
      [3, 4, 5],
      [6, 7, 8],
      [0, 3, 6],
      [1, 4, 7],
      [2, 5, 8],
      [0, 4, 8],
      [2, 4, 6],
    ];

    for (let combo of winningCombinations) {
      const [a, b, c] = combo;
      if (board[a] && board[a] === board[b] && board[a] === board[c]) {
        return board[a];
      }
    }
    return null;
  };

  const winner = checkWinner();

  const handleRestart = () => {
    setBoard(Array(9).fill(null));
    setIsXTurn(true);
  };

  return (
    <div style={{ textAlign: "center", fontFamily: "Arial, sans-serif" }}>
      <h2>Tic Tac Toe</h2>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(3, 60px)",
          gap: "5px",
          justifyContent: "center",
          margin: "20px auto",
        }}
      >
        {board.map((cell, index) => (
          <button
            key={index}
            style={{
              width: "60px",
              height: "60px",
              fontSize: "24px",
              fontWeight: "bold",
            }}
            onClick={() => handleClick(index)}
          >
            {cell}
          </button>
        ))}
      </div>
      {winner ? (
        <h3>Winner: {winner}</h3>
      ) : (
        <h3>Next Turn: {isXTurn ? "X" : "O"}</h3>
      )}
      <button
        style={{
          marginTop: "10px",
          padding: "5px 10px",
          fontSize: "16px",
        }}
        onClick={handleRestart}
      >
        Restart
      </button>
    </div>
  );
}

export default TicTacToe;
