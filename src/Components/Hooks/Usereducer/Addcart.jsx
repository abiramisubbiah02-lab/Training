import React, { useReducer } from "react";

const products = [
  { id: 1, name: "Mobile", price: 15000 },
  { id: 2, name: "Laptop", price: 55000 },
  { id: 3, name: "Headphones", price: 2000 },
];

// Initial State
const initialState = {
  cart: [],
};

// Reducer (NOT exported)
const cartReducer = (state, action) => {
  switch (action.type) {
    case "ADD_ITEM": {
      const existingItem = state.cart.find(
        (item) => item.id === action.payload.id
      );

      if (existingItem) {
        return {
          ...state,
          cart: state.cart.map((item) =>
            item.id === action.payload.id
              ? { ...item, qty: item.qty + 1 }
              : item
          ),
        };
      }

      return {
        ...state,
        cart: [...state.cart, { ...action.payload, qty: 1 }],
      };
    }

    case "REMOVE_ITEM":
      return {
        ...state,
        cart: state.cart.filter(
          (item) => item.id !== action.payload
        ),
      };

    case "CLEAR_CART":
      return {
        ...state,
        cart: [],
      };

    default:
      return state;
  }
};

const Addcart = () => {
  const [state, dispatch] = useReducer(cartReducer, initialState);

  const totalPrice = state.cart.reduce(
    (total, item) => total + item.price * item.qty,
    0
  );

  return (
    <div style={{ padding: "20px" }}>
      <h2> Products</h2>

      {products.map((product) => (
        <div key={product.id}>
          {product.name} - ₹{product.price}
          <button
            onClick={() =>
              dispatch({ type: "ADD_ITEM", payload: product })
            }
            style={{ marginLeft: "10px" }}
          >
            Add
          </button>
        </div>
      ))}

      <hr />

      <h2>🛒 Cart</h2>

      {state.cart.length === 0 && <p>Cart is empty</p>}

      {state.cart.map((item) => (
        <div key={item.id}>
          {item.name} - ₹{item.price} × {item.qty}
          <button
            onClick={() =>
              dispatch({ type: "ADD_ITEM", payload: item })
            }
          >
            +
          </button>
          <button
            onClick={() =>
              dispatch({
                type: "REMOVE_ITEM",
                payload: item.id,
              })
            }
          >
            Remove
          </button>
        </div>
      ))}

      <hr />

      <h3>Total Price: ₹{totalPrice}</h3>

      {state.cart.length > 0 && (
        <button
          onClick={() => dispatch({ type: "CLEAR_CART" })}
        >
          Clear Cart
        </button>
      )}
    </div>
  );
};

export default Addcart;
