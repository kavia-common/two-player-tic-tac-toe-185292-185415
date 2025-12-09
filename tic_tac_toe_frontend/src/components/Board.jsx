import React from 'react';

/**
 * Board.jsx
 * A simple, styled 3x3 Tic Tac Toe board component.
 *
 * Props:
 * - squares: Array(9) representing the 9 squares; each value can be 'X', 'Y', or null.
 * - onSquareClick: function(index: number) => void; called when a square is clicked.
 * - currentPlayer: string representing the current player indicator, e.g., 'X' or 'O'.
 * - gameStatus: string indicating current game status, e.g., 'Your turn', 'X wins', 'Draw'.
 *
 * Notes:
 * - Clicking a square calls onSquareClick(index) only if the square is empty and the game is not finished
 *   (finished if gameStatus contains 'wins' or 'draw' case-insensitive).
 * - Uses a light modern theme with accents: primary #3b82f6, success #06b6d4, background #f9fafb, text #111827.
 */

// PUBLIC_INTERFACE
function Board({
  squares = Array(9).fill(null),
  onSquareClick = () => {},
  currentPlayer = 'X',
  gameStatus = 'Your turn',
}) {
  /** Determine if the game is over based on gameStatus text (case-insensitive match for wins/draw). */
  const isGameOver = /wins|draw/i.test(String(gameStatus));

  /** Inline styles to keep component self-contained and themed. */
  const styles = {
    wrapper: {
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      background: '#f9fafb',
      color: '#111827',
      padding: '24px',
      boxSizing: 'border-box',
    },
    card: {
      background: '#ffffff',
      borderRadius: '12px',
      boxShadow: '0 10px 20px rgba(0,0,0,0.06), 0 2px 6px rgba(0,0,0,0.04)',
      padding: '20px',
      width: 'max-content',
      border: '1px solid rgba(17, 24, 39, 0.06)',
    },
    header: {
      marginBottom: '12px',
      display: 'flex',
      alignItems: 'baseline',
      gap: '12px',
      justifyContent: 'space-between',
    },
    title: {
      fontSize: '18px',
      fontWeight: 700,
      color: '#111827',
      margin: 0,
    },
    subtitle: {
      fontSize: '14px',
      fontWeight: 500,
      color: '#64748b',
      margin: 0,
    },
    status: {
      marginTop: '4px',
      fontSize: '14px',
      color: isGameOver ? '#06b6d4' : '#3b82f6',
      fontWeight: 600,
    },
    grid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(3, 80px)',
      gap: '8px',
      justifyContent: 'center',
      alignItems: 'center',
      marginTop: '8px',
    },
    note: {
      marginTop: '12px',
      fontSize: '12px',
      color: '#64748b',
      textAlign: 'center',
    },
  };

  /**
   * Square component rendered as a button with accessible states.
   * Prevents click when already filled or when game is finished.
   */
  const Square = ({ value, onClick, index }) => {
    const filled = Boolean(value);

    const squareStyles = {
      width: '80px',
      height: '80px',
      borderRadius: '8px',
      border: `2px solid ${filled ? '#3b82f6' : '#e5e7eb'}`,
      background: '#ffffff',
      color: '#111827',
      fontSize: '28px',
      fontWeight: 700,
      cursor: filled || isGameOver ? 'not-allowed' : 'pointer',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      transition: 'border-color 120ms ease, transform 120ms ease, box-shadow 120ms ease',
      boxShadow: '0 1px 2px rgba(0,0,0,0.04)',
      outline: 'none',
    };

    const handleClick = () => {
      if (filled || isGameOver) return;
      onClick(index);
    };

    // Accessible label and state
    const ariaLabel = filled
      ? `Square ${index + 1}, occupied by ${value}`
      : `Square ${index + 1}, empty. Click to place ${currentPlayer}`;

    return (
      <button
        type="button"
        onClick={handleClick}
        aria-label={ariaLabel}
        aria-disabled={filled || isGameOver}
        disabled={filled || isGameOver}
        style={squareStyles}
        onMouseEnter={(e) => {
          if (!filled && !isGameOver) {
            e.currentTarget.style.borderColor = '#3b82f6';
            e.currentTarget.style.transform = 'translateY(-1px)';
            e.currentTarget.style.boxShadow = '0 4px 10px rgba(59,130,246,0.15)';
          }
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.borderColor = filled ? '#3b82f6' : '#e5e7eb';
          e.currentTarget.style.transform = 'translateY(0)';
          e.currentTarget.style.boxShadow = '0 1px 2px rgba(0,0,0,0.04)';
        }}
        onFocus={(e) => {
          e.currentTarget.style.outline = '3px solid rgba(6,182,212,0.35)'; // #06b6d4 focus ring
          e.currentTarget.style.outlineOffset = '2px';
        }}
        onBlur={(e) => {
          e.currentTarget.style.outline = 'none';
          e.currentTarget.style.outlineOffset = '0';
        }}
      >
        {value}
      </button>
    );
  };

  return (
    <div style={styles.wrapper}>
      <div style={styles.card}>
        <div style={styles.header}>
          <h2 style={styles.title}>Player: {currentPlayer}</h2>
          <p style={styles.subtitle}>Tic Tac Toe</p>
        </div>
        <div style={styles.status} role="status" aria-live="polite">
          {gameStatus}
        </div>
        <div style={styles.grid}>
          {squares.map((val, idx) => (
            <Square
              key={idx}
              value={val}
              index={idx}
              onClick={onSquareClick}
            />
          ))}
        </div>
        <div style={styles.note}>
          Click a square to place your mark. First to align three wins.
        </div>
      </div>
    </div>
  );
}

export default Board;
