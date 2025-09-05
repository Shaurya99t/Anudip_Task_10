import React, { useState } from 'react';

function Greeting() {
  const [name, setName] = useState("Shaurya");
  const getMessage = (userName) => {
    if (!userName) {
      return "Hello, welcome!";
    }
    return `Hello, welcome to ${userName}!`;
  };

  return (
    <div className="card">
      <h2>Greeting Generator</h2>
      <div className="input-group">
        <label htmlFor="name">Enter your name:</label>
        <input
          id="name"
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="e.g., Shaurya"
        />
      </div>
      <div className="output">
        <h1>{getMessage(name)}</h1>
      </div>
    </div>
  );
}

export default Greeting;