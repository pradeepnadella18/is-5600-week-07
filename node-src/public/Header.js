import React from "react";
import { Link } from "react-router-dom";
import { useCart } from "../state/CartProvider";

const Header = () => {
  const { cartItems } = useCart();

  const totalItems = cartItems.reduce(
    (acc, item) => acc + item.quantity,
    0
  );

  return (
    <header className="pa3 flex items-center justify-between">
      <Link to="/">My Store</Link>

      <nav>
        <Link to="/orders" className="mr3">Orders</Link>
        <Link to="/cart">
          🛒 Cart ({totalItems})
        </Link>
      </nav>
    </header>
  );
};

export default Header;
