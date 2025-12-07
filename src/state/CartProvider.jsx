import React, { createContext, useContext, useReducer } from "react";

const CartContext = createContext();

const ADD_ITEM = "ADD_ITEM";
const REMOVE_ITEM = "REMOVE_ITEM";
const UPDATE_ITEM_QUANTITY = "UPDATE_ITEM_QUANTITY";

const initialState = {
  cartItems: [],
};

function cartReducer(state, action) {
  switch (action.type) {
    case ADD_ITEM: {
      const item = action.payload;

      const existing = state.cartItems.find((p) => p.id === item.id);

      if (existing) {
        // increase quantity if already in cart
        return {
          ...state,
          cartItems: state.cartItems.map((p) =>
            p.id === item.id
              ? { ...p, quantity: p.quantity + 1 }
              : p
          ),
        };
      }

      // add new item with quantity 1
      return {
        ...state,
        cartItems: [...state.cartItems, { ...item, quantity: 1 }],
      };
    }

    case REMOVE_ITEM: {
      const id = action.payload;
      return {
        ...state,
        cartItems: state.cartItems.filter((p) => p.id !== id),
      };
    }

    // 🔹 YOUR TASK 1: UPDATE_ITEM_QUANTITY
    case UPDATE_ITEM_QUANTITY: {
      const { id, quantity } = action.payload;

      return {
        ...state,
        cartItems: state.cartItems.map((item) =>
          item.id === id ? { ...item, quantity } : item
        ),
      };
    }

    default:
      return state;
  }
}

export const CartProvider = ({ children }) => {
  const [state, dispatch] = useReducer(cartReducer, initialState);

  const addToCart = (product) => {
    dispatch({ type: ADD_ITEM, payload: product });
  };

  const removeFromCart = (id) => {
    dispatch({ type: REMOVE_ITEM, payload: id });
  };

  // 🔹 YOUR TASK 2: getCartTotal
  const getCartTotal = () => {
    return state.cartItems.reduce((total, item) => {
      return total + item.price * item.quantity;
    }, 0);
  };

  const updateItemQuantity = (id, quantity) => {
    dispatch({
      type: UPDATE_ITEM_QUANTITY,
      payload: { id, quantity: Number(quantity) },
    });
  };

  return (
    <CartContext.Provider
      value={{
        cartItems: state.cartItems,
        addToCart,
        removeFromCart,
        updateItemQuantity,
        getCartTotal,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => useContext(CartContext);
