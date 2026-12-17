import React from "react";

interface CartProps {
  cartItems: string[];
  onClear: () => void;
}

const Cart = ({ cartItems, onClear }: CartProps) => {
  return (
    <>
      <div>Cart</div>
      <ul>
        {cartItems.map((item, index) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
      <button onClick={onClear}>clear</button>
    </>
  );
};

export default Cart;
