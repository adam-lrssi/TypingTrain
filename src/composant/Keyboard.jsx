import React from 'react';

const Keyboard = ({ activeKey }) => {
  const rows = [
    ["q", "w", "e", "r", "t", "y", "u", "i", "o", "p"],
    ["a", "s", "d", "f", "g", "h", "j", "k", "l"],
    ["z", "x", "c", "v", "b", "n", "m"]
  ];

  return (
    <div className="keyboard">
      {rows.map((row, i) => (
        <div key={i} className="keyboard-row">
          {row.map((key) => (
            <div 
              key={key} 
              className={`key ${activeKey === key ? 'highlight' : ''}`}
            >
              {key}
            </div>
          ))}
        </div>
      ))}
      <div className="keyboard-row">
        <div className={`key space ${activeKey === " " ? 'highlight' : ''}`}>
          espace
        </div>
      </div>
    </div>
  );
};

export default Keyboard;