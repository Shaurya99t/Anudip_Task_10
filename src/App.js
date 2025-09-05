import React from 'react';
import './App.css';
import Greeting from './Greeting';
import ProductPrice from './ProductPrice';
import UserProfile from './UserProfile';

function App() {
  return (
    <div className="App">
      <Greeting />
      <ProductPrice />
      <UserProfile />
    </div>
  );
}

export default App;