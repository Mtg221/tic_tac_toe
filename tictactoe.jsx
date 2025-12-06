import React, { useState } from "react";
export default function TicTacToe() {
  const [history, setHistory] = useState([Array(9).fill(null)]);
  const [step, setStep] = useState(0);
  const xIsNext = step % 2 === 0;
  const current = history[step];

  function handleClick(i) {
    if (calculateWinner(current) || current[i]) return;
    const next = current.slice();
    next[i] = xIsNext ? "X" : "O";
    const newHistory = history.slice(0, step + 1).concat([next]);
    setHistory(newHistory);
    setStep(newHistory.length - 1);
  }

  function jumpTo(move) {
    setStep(move);
  }

  function reset() {
    setHistory([Array(9).fill(null)]);
    setStep(0);
  }

  const winnerInfo = calculateWinner(current);
  const status = winnerInfo
    ? `Winner: ${winnerInfo.player}`
    : current.every(Boolean)
    ? "Draw"
    : `Next player: ${xIsNext ? "X" : "O"}`;

  const containerStyle = {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    minHeight: "100vh",
    background: "#f5f5f5",
  };

  const cardStyle = {
    background: "white",
    padding: "20px",
    borderRadius: "12px",
    width: "350px",
    boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
  };

  const gridStyle = {
    display: "grid",
    gridTemplateColumns: "repeat(3, 1fr)",
    gap: "10px",
    marginBottom: "20px",
  };

  const squareStyle = (highlight) => ({
    height: "80px",
    fontSize: "28px",
    fontWeight: "bold",
    background: highlight ? "#fff3b0" : "#e0e0e0",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
  });

  const buttonStyle = {
    padding: "6px 12px",
    background: "#ffdddd",
    border: "1px solid #ffaaaa",
    borderRadius: "6px",
    cursor: "pointer",
  };

  return (
    <div style={containerStyle}>
      <div style={cardStyle}>
        <h2 style={{ textAlign: "center", marginBottom: "15px" }}>Tic Tac Toe</h2>
        <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "10px" }}>
          <div>{status}</div>
          <button onClick={reset} style={buttonStyle}>Reset</button>
        </div>

        <div style={gridStyle}>
          {current.map((val, i) => (
            <button
              key={i}
              onClick={() => handleClick(i)}
              style={squareStyle(winnerInfo && winnerInfo.line.includes(i))}
            >
              {val}
            </button>
          ))}
        </div>

        <div>
          <strong>History</strong>
          <ol style={{ maxHeight: "120px", overflowY: "auto", paddingLeft: "20px" }}>
            {history.map((_, move) => (
              <li key={move}>
                <button
                  onClick={() => jumpTo(move)}
                  style={{
                    background: move === step ? "#d0e7ff" : "transparent",
                    border: "none",
                    cursor: "pointer",
                    padding: "4px",
                  }}
                >
                  {move === 0 ? "Go to start" : `Go to move #${move}`}
                </button>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </div>
  );
}

function calculateWinner(squares) {
  const lines = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6],
  ];
  for (let i = 0; i < lines.length; i++) {
    const [a, b, c] = lines[i];
    if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) {
      return { player: squares[a], line: lines[i] };
    }
  }
  return null;
}
