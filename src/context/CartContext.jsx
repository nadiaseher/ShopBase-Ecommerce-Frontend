import { createContext, useContext, useReducer, useMemo } from "react";

const CartContext = createContext();

const initialState = {
  cart: [],
  wishlist: [],
};

function reducer(state, action) {
  switch (action.type) {
    case "ADD_TO_CART": {
      const existing = state.cart.find(
        (item) => item.id === action.product.id
      );

      if (existing) {
        return {
          ...state,
          cart: state.cart.map((item) =>
            item.id === action.product.id
              ? {
                  ...item,
                  quantity: item.quantity + 1,
                }
              : item
          ),
        };
      }

      return {
        ...state,
        cart: [
          ...state.cart,
          {
            ...action.product,
            quantity: 1,
          },
        ],
      };
    }

    case "REMOVE_FROM_CART":
      return {
        ...state,
        cart: state.cart.filter(
          (item) => item.id !== action.id
        ),
      };

    case "INCREASE":
      return {
        ...state,
        cart: state.cart.map((item) =>
          item.id === action.id
            ? {
                ...item,
                quantity: item.quantity + 1,
              }
            : item
        ),
      };

    case "DECREASE":
      return {
        ...state,
        cart: state.cart
          .map((item) =>
            item.id === action.id
              ? {
                  ...item,
                  quantity: item.quantity - 1,
                }
              : item
          )
          .filter((item) => item.quantity > 0),
      };

    case "CLEAR_CART":
      return {
        ...state,
        cart: [],
      };

    case "TOGGLE_WISHLIST": {
      const exists = state.wishlist.some(
        (item) => item.id === action.product.id
      );

      return {
        ...state,
        wishlist: exists
          ? state.wishlist.filter(
              (item) => item.id !== action.product.id
            )
          : [...state.wishlist, action.product],
      };
    }

    default:
      return state;
  }
}

export function CartProvider({ children }) {
  const [state, dispatch] = useReducer(
    reducer,
    initialState
  );

  const total = useMemo(
    () =>
      state.cart.reduce(
        (sum, item) =>
          sum +
          Number(item.price || 0) * item.quantity,
        0
      ),
    [state.cart]
  );

  const cartCount = useMemo(
    () =>
      state.cart.reduce(
        (total, item) => total + item.quantity,
        0
      ),
    [state.cart]
  );

  const value = {
    cart: state.cart,
    wishlist: state.wishlist,
    total,
    cartCount,
    dispatch,
  };

  return (
    <CartContext.Provider value={value}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  return useContext(CartContext);
}