import React, { useState, useEffect } from 'react';
import '../TTT.css'

export function TicTacToe() {
  // Define state for the game's cells and the status text
  const [cells, setCells] = useState(Array(9).fill(''));
  const [currentPlayer, setCurrentPlayer] = useState('X');
  const [statusText, setStatusText] = useState(`${currentPlayer}'s turn`);
  const [running, setRunning] = useState(true);

  // Define win conditions
  const winConditions = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6],
  ];

  // Handle cell click
  const cellClicked = (index) => {
    if (cells[index] !== '' || !running) {
      return;
    }

    const newCells = [...cells];
    newCells[index] = currentPlayer;
    setCells(newCells);
    checkWinner(newCells);
  };

  // Check for a winner
  const checkWinner = (newCells) => {
    let roundWon = false;

    for (let i = 0; i < winConditions.length; i++) {
      const [a, b, c] = winConditions[i];
      if (newCells[a] && newCells[a] === newCells[b] && newCells[a] === newCells[c]) {
        roundWon = true;
        break;
      }
    }

    if (roundWon) {
      setStatusText(`${currentPlayer} wins!`);
      setRunning(false);
    } else if (!newCells.includes('')) {
      setStatusText(`Draw!`);
      setRunning(false);
    } else {
      changePlayer();
    }
  };

  // Change the current player
  const changePlayer = () => {
    setCurrentPlayer(currentPlayer === 'X' ? 'O' : 'X');
    setStatusText(`${currentPlayer === 'X' ? 'O' : 'X'}'s turn`);
  };

  // Restart the game
  const restartGame = () => {
    setCells(Array(9).fill(''));
    setCurrentPlayer('X');
    setStatusText(`X's turn`);
    setRunning(true);
  };

  // Render the game
  return (
    <>

      <div id="gameContainer">
        {/* <h2>Welcome to my game </h2> */}
        <h2>Tic Tac Toe</h2>
        <div id="cellContainer">
          {cells.map((cell, index) => (
            <div key={index} className="cell" onClick={() => cellClicked(index)}>
              {cell}
            </div>
          ))}
        </div>
        <div id="statusText">{statusText}</div>
        <button onClick={restartGame}>Reset</button>
      </div>
    </>
  );
}