export default function customerReducer(state, action) {
  switch (action.type) {
    // ==========================
    // BOOKS
    // ==========================
    case "SET_BOOKS":
      localStorage.setItem("customer_books", JSON.stringify(action.payload));
      return { ...state, books: action.payload };

    // ==========================
    // CATEGORIES
    // ==========================
    case "SET_CATEGORIES":
      localStorage.setItem(
        "customer_categories",
        JSON.stringify(action.payload),
      );
      return { ...state, categories: action.payload };

    // ==========================
    // AUTHORS
    // ==========================
    case "SET_AUTHORS":
      localStorage.setItem("customer_authors", JSON.stringify(action.payload));
      return { ...state, authors: action.payload };

    // ==========================
    // STORE LOCATIONS
    // ==========================
    case "SET_STORE_LOCATIONS":
      localStorage.setItem(
        "customer_store_locations",
        JSON.stringify(action.payload),
      );
      return { ...state, storeLocations: action.payload };

    // ==========================
    // CART
    // ==========================
    case "SET_CART":
      localStorage.setItem("customer_cart", JSON.stringify(action.payload));
      return { ...state, cart: action.payload };

    case "UPDATE_CART":
      localStorage.setItem("customer_cart", JSON.stringify(action.payload));
      return { ...state, cart: action.payload };

    case "CLEAR_CART":
      localStorage.removeItem("customer_cart");
      return { ...state, cart: [] };

    // ==========================
    // ORDERS
    // ==========================
    case "SET_ORDERS":
      localStorage.setItem("customer_orders", JSON.stringify(action.payload));
      return { ...state, orders: action.payload };

    case "ADD_ORDER": {
      const updated = [action.payload, ...state.orders];
      localStorage.setItem("customer_orders", JSON.stringify(updated));
      return { ...state, orders: updated };
    }

    case "CANCEL_ORDER": {
      const updated = state.orders.map((order) =>
        order.id === action.payload.id
          ? { ...order, status: "cancelled" }
          : order,
      );
      localStorage.setItem("customer_orders", JSON.stringify(updated));
      return { ...state, orders: updated };
    }

    // ==========================
    // RATINGS
    // ==========================
    case "SET_RATINGS":
      localStorage.setItem("customer_ratings", JSON.stringify(action.payload));
      return { ...state, ratings: action.payload };

    case "ADD_RATING": {
      const updated = [action.payload, ...state.ratings];
      localStorage.setItem("customer_ratings", JSON.stringify(updated));
      return { ...state, ratings: updated };
    }

    case "UPDATE_RATING": {
      const updated = state.ratings.map((item) =>
        item.id === action.payload.id ? action.payload : item,
      );
      localStorage.setItem("customer_ratings", JSON.stringify(updated));
      return { ...state, ratings: updated };
    }

    case "DELETE_RATING": {
      const updated = state.ratings.filter(
        (item) => item.id !== action.payload,
      );
      localStorage.setItem("customer_ratings", JSON.stringify(updated));
      return { ...state, ratings: updated };
    }

    // ==========================
    // AI CHAT
    // ==========================
    case "SET_AI_CHAT":
      return { ...state, aiChat: action.payload };

    default:
      return state;
  }
}
