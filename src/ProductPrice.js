import React, { useState } from 'react';

function ProductPrice() {
  const [price, setPrice] = useState(500);
  const [discount, setDiscount] = useState(10);

  const calculateDiscount = (p, d) => {
    if (isNaN(p) || isNaN(d) || p <= 0) {
      return "Please enter valid numbers.";
    }
    const finalPrice = p - (p * (d / 100));
    return finalPrice.toFixed(2);
  };

  return (
    <div className="card">
      <h2>Discount Calculator</h2>
      <div className="input-group">
        <label htmlFor="price">Original Price:</label>
        <input
          id="price"
          type="number"
          value={price}
          onChange={(e) => setPrice(parseFloat(e.target.value))}
          placeholder="e.g., 500"
        />
      </div>
      <div className="input-group">
        <label htmlFor="discount">Discount (%):</label>
        <input
          id="discount"
          type="number"
          value={discount}
          onChange={(e) => setDiscount(parseFloat(e.target.value))}
          placeholder="e.g., 10"
        />
      </div>
      <div className="output">
        <h3>Final Price After discount : Rs {calculateDiscount(price, discount)}/-</h3>
      </div>
    </div>
  );
}

export default ProductPrice;