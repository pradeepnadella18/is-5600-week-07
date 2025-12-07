import React from "react";
import { useCart } from "../state/CartProvider";

const Cart = () => {
  const {
    cartItems,
    updateItemQuantity,
    removeFromCart,
    getCartTotal,
  } = useCart();

  if (cartItems.length === 0) {
    return <div className="pa4">Your cart is empty.</div>;
  }

  return (
    <div className="pa4">
      <h1>Your Cart</h1>

      {cartItems.map((item) => (
        <div
          key={item.id}
          className="flex items-center justify-between pv2"
        >
          <div>
            <div>{item.name}</div>
            <div>${item.price}</div>
          </div>

          <div>
            <input
              type="number"
              min="1"
              value={item.quantity}
              onChange={(e) =>
                updateItemQuantity(item.id, e.target.value)
              }
              className="w3 mr2"
            />
            <button onClick={() => removeFromCart(item.id)}>
              Remove
            </button>
          </div>
        </div>
      ))}

      <h2 className="mt3">
        Total: ${getCartTotal().toFixed(2)}
      </h2>
    </div>
  );
};

export default Cart;
