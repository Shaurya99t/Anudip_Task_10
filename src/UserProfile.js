import React, { useState } from 'react';

function UserProfile() {
  const [userName, setUserName] = useState("Shaurya");
  const [age, setAge] = useState(25);

  const getUserInfo = (name, userAge) => {
    if (!name || !userAge || userAge <= 0) {
      return "Please provide a valid name and age.";
    }
    return `Hi ${name} you are ${userAge} years old.`;
  };

  return (
    <div className="card">
      <h2>User Profile Display</h2>
      <div className="input-group">
        <label htmlFor="userName">User Name:</label>
        <input
          id="userName"
          type="text"
          value={userName}
          onChange={(e) => setUserName(e.target.value)}
          placeholder="e.g., Shaurya"
        />
      </div>
      <div className="input-group">
        <label htmlFor="age">Age:</label>
        <input
          id="age"
          type="number"
          value={age}
          onChange={(e) => setAge(parseInt(e.target.value, 10))}
          placeholder="e.g., 25"
        />
      </div>
      <div className="output">
        <p>{getUserInfo(userName, age)}</p>
      </div>
    </div>
  );
}

export default UserProfile;