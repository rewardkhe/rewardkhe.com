import { useEffect, useRef, useState } from 'react';
import '../TTT.css'

export function TicTacToe() {
  // Define state for the game's cells and the status text
  const [cells, setCells] = useState(Array(9).fill(''));
  const [currentPlayer, setCurrentPlayer] = useState('X');
  const [statusText, setStatusText] = useState(`${currentPlayer}'s turn`);
  const [running, setRunning] = useState(true);
  const [winningLine, setWinningLine] = useState(null);
  const [confettiPieces, setConfettiPieces] = useState([]);
  const confettiTimerRef = useRef(null);
  const cellContainerRef = useRef(null);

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
    let winningCombo = null;

    for (let i = 0; i < winConditions.length; i++) {
      const [a, b, c] = winConditions[i];
      if (newCells[a] && newCells[a] === newCells[b] && newCells[a] === newCells[c]) {
        roundWon = true;
        winningCombo = [a, b, c];
        break;
      }
    }

    if (roundWon) {
      setStatusText(`${currentPlayer} wins!`);
      setRunning(false);
      setWinningLine(getWinningLineStyle(winningCombo));
      triggerConfetti();
    } else if (!newCells.includes('')) {
      setStatusText(`Draw!`);
      setRunning(false);
      setWinningLine(null);
    } else {
      changePlayer();
    }
  };

  const getWinningLineStyle = (combo) => {
    const container = cellContainerRef.current;
    if (!container) return null;
    const cellElements = container.querySelectorAll('.cell');
    if (cellElements.length < 9) return null;

    const [start, , end] = combo;
    const containerRect = container.getBoundingClientRect();
    const startRect = cellElements[start].getBoundingClientRect();
    const endRect = cellElements[end].getBoundingClientRect();

    const x1 = (startRect.left - containerRect.left) + (startRect.width / 2);
    const y1 = (startRect.top - containerRect.top) + (startRect.height / 2);
    const x2 = (endRect.left - containerRect.left) + (endRect.width / 2);
    const y2 = (endRect.top - containerRect.top) + (endRect.height / 2);

    const dx = x2 - x1;
    const dy = y2 - y1;
    const length = Math.sqrt(dx * dx + dy * dy);
    const extensionFactor = 1.25;
    const extendedLength = length * extensionFactor;
    const extraPerSide = (extendedLength - length) / 2;
    const unitX = length === 0 ? 0 : dx / length;
    const unitY = length === 0 ? 0 : dy / length;
    const startX = x1 - unitX * extraPerSide;
    const startY = y1 - unitY * extraPerSide;
    const angle = Math.atan2(dy, dx) * (180 / Math.PI);

    return {
      left: `${startX}px`,
      top: `${startY}px`,
      width: `${extendedLength}px`,
      '--line-angle': `${angle}deg`,
    };
  };

  const triggerConfetti = () => {
    const colors = ['#ff4d4f', '#fadb14', '#36cfc9', '#597ef7', '#ff85c0', '#95de64'];
    const pieces = Array.from({ length: 160 }, (_, index) => ({
      id: `${Date.now()}-${index}`,
      style: {
        left: `${Math.random() * 100}%`,
        backgroundColor: colors[index % colors.length],
        '--w': `${8 + (Math.random() * 10)}px`,
        '--h': `${16 + (Math.random() * 20)}px`,
        '--dx': `${(Math.random() * 560) - 280}px`,
        '--dy': `${420 + (Math.random() * 520)}px`,
        '--rot': `${(Math.random() * 1080) - 540}deg`,
        '--delay': `${Math.random() * 120}ms`,
        '--dur': `${1200 + (Math.random() * 1000)}ms`,
      },
    }));

    setConfettiPieces(pieces);
    if (confettiTimerRef.current) clearTimeout(confettiTimerRef.current);
    confettiTimerRef.current = setTimeout(() => setConfettiPieces([]), 7000);
  };

  useEffect(() => {
    return () => {
      if (confettiTimerRef.current) clearTimeout(confettiTimerRef.current);
    };
  }, []);

  useEffect(() => {
    const syncFooterOffset = () => {
      const footer = document.querySelector('footer');
      const footerHeight = footer ? footer.offsetHeight : 0;
      document.documentElement.style.setProperty('--ttt-footer-offset', `${footerHeight}px`);
    };

    syncFooterOffset();
    window.addEventListener('resize', syncFooterOffset);

    return () => {
      window.removeEventListener('resize', syncFooterOffset);
      document.documentElement.style.removeProperty('--ttt-footer-offset');
    };
  }, []);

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
    setWinningLine(null);
    setConfettiPieces([]);
    if (confettiTimerRef.current) clearTimeout(confettiTimerRef.current);
  };

  // Render the game
  return (
    <>

      <div id="gameContainer">
        {/* <h2>Welcome to my game </h2> */}
        <h2>Tic Tac Toe</h2>
        <div id="cellContainer" ref={cellContainerRef}>
          {cells.map((cell, index) => (
            <div key={index} className="cell" onClick={() => cellClicked(index)}>
              {cell}
            </div>
          ))}
          {winningLine && <div className="win-line" style={winningLine} />}
        </div>
        <div id="statusText">{statusText}</div>
        <button onClick={restartGame}>Reset</button>
      </div>
      <div className="confetti-layer" aria-hidden="true">
        {confettiPieces.map((piece) => (
          <span key={piece.id} className="confetti-piece" style={piece.style} />
        ))}
      </div>
      <div className='animal ttt-animal'><div> <video width="50px" height="auto" muted autoPlay loop playsInline> <source src = "/f(1).mp4" type="video/mp4"/> </video> </div> <div> <video width="60px" height="auto" muted autoPlay loop playsInline> <source src = "/f(2).mp4" type="video/mp4"/> </video> </div> <div> <video width="80px" height="auto" muted autoPlay loop playsInline> <source src = "/f(3).mp4" type="video/mp4"/> </video> </div> <div> <video width="70px" height="auto" muted autoPlay loop playsInline> <source src = "/f(4).mp4" type="video/mp4"/> </video> </div> <div> <video width="80px" height="auto" muted autoPlay loop playsInline> <source src = "/f(5).mp4" type="video/mp4"/> </video> </div> <div> <video width="30px" height="auto" muted autoPlay loop playsInline> <source src = "/f(6).mp4" type="video/mp4"/> </video> </div> </div></>
  );
}
