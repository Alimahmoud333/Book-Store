export default function adminReducer(state, action) {
  switch (action.type) {
    // ==========================
    // DASHBOARD
    // ==========================

    case "SET_DASHBOARD":
      localStorage.setItem("admin_dashboard", JSON.stringify(action.payload));
      return {
        ...state,
        dashboard: action.payload,
      };

    // ==========================
    // CATEGORIES
    // ==========================

    case "SET_CATEGORIES":
      localStorage.setItem("admin_categories", JSON.stringify(action.payload));

      return {
        ...state,
        categories: action.payload,
      };

    case "ADD_CATEGORY": {
      const updated = [action.payload, ...state.categories];

      localStorage.setItem("admin_categories", JSON.stringify(updated));

      return {
        ...state,
        categories: updated,
      };
    }

    case "UPDATE_CATEGORY": {
      const updated = state.categories.map((item) =>
        item.id === action.payload.id ? action.payload : item,
      );

      localStorage.setItem("admin_categories", JSON.stringify(updated));

      return {
        ...state,
        categories: updated,
      };
    }

    case "DELETE_CATEGORY": {
      const updated = state.categories.filter(
        (item) => item.id !== action.payload,
      );

      localStorage.setItem("admin_categories", JSON.stringify(updated));

      return {
        ...state,
        categories: updated,
      };
    }

    // ==========================
    // AUTHORS
    // ==========================

    case "SET_AUTHORS":
      localStorage.setItem("admin_authors", JSON.stringify(action.payload));

      return {
        ...state,
        authors: action.payload,
      };

    case "ADD_AUTHOR": {
      const updated = [action.payload, ...state.authors];

      localStorage.setItem("admin_authors", JSON.stringify(updated));

      return {
        ...state,
        authors: updated,
      };
    }

    case "UPDATE_AUTHOR": {
      const updated = state.authors.map((item) =>
        item.id === action.payload.id ? action.payload : item,
      );

      localStorage.setItem("admin_authors", JSON.stringify(updated));

      return {
        ...state,
        authors: updated,
      };
    }

    case "DELETE_AUTHOR": {
      const updated = state.authors.filter(
        (item) => item.id !== action.payload,
      );

      localStorage.setItem("admin_authors", JSON.stringify(updated));

      return {
        ...state,
        authors: updated,
      };
    }

    // ==========================
    // BOOKS
    // ==========================

    case "SET_BOOKS":
      localStorage.setItem("admin_books", JSON.stringify(action.payload));

      return {
        ...state,
        books: action.payload,
      };

    case "ADD_BOOK": {
      const updated = [action.payload, ...state.books];

      localStorage.setItem("admin_books", JSON.stringify(updated));

      return {
        ...state,
        books: updated,
      };
    }

    case "UPDATE_BOOK": {
      const updated = state.books.map((item) =>
        item.id === action.payload.id ? action.payload : item,
      );

      localStorage.setItem("admin_books", JSON.stringify(updated));

      return {
        ...state,
        books: updated,
      };
    }

    case "DELETE_BOOK": {
      const updated = state.books.filter((item) => item.id !== action.payload);

      localStorage.setItem("admin_books", JSON.stringify(updated));

      return {
        ...state,
        books: updated,
      };
    }

    // ==========================
    // USERS
    // ==========================

    case "SET_USERS":
      localStorage.setItem("admin_users", JSON.stringify(action.payload));
      return {
        ...state,
        users: action.payload,
      };

    case "ADD_USER": {
      const updated = [action.payload, ...state.users];
      localStorage.setItem("admin_users", JSON.stringify(updated));
      return {
        ...state,
        users: updated,
      };
    }

    case "UPDATE_USER": {
      const updated = state.users.map((item) =>
        item.id === action.payload.id ? action.payload : item,
      );
      localStorage.setItem("admin_users", JSON.stringify(updated));
      return {
        ...state,
        users: updated,
      };
    }

    case "DELETE_USER": {
      const updated = state.users.filter((item) => item.id !== action.payload);
      localStorage.setItem("admin_users", JSON.stringify(updated));
      return {
        ...state,
        users: updated,
      };
    }

    // ==========================
    // STORE LOCATIONS
    // ==========================

    case "SET_STORE_LOCATIONS":
      localStorage.setItem(
        "admin_store_locations",
        JSON.stringify(action.payload),
      );
      return {
        ...state,
        storeLocations: action.payload,
      };

    case "ADD_STORE_LOCATION": {
      const updated = [action.payload, ...state.storeLocations];
      localStorage.setItem("admin_store_locations", JSON.stringify(updated));
      return {
        ...state,
        storeLocations: updated,
      };
    }

    case "UPDATE_STORE_LOCATION": {
      const updated = state.storeLocations.map((item) =>
        item.id === action.payload.id ? action.payload : item,
      );
      localStorage.setItem("admin_store_locations", JSON.stringify(updated));
      return {
        ...state,
        storeLocations: updated,
      };
    }

    case "DELETE_STORE_LOCATION": {
      const updated = state.storeLocations.filter(
        (item) => item.id !== action.payload,
      );
      localStorage.setItem("admin_store_locations", JSON.stringify(updated));
      return {
        ...state,
        storeLocations: updated,
      };
    }

    // ==========================
    // ORDERS
    // ==========================

    case "SET_ORDERS":
      localStorage.setItem("admin_orders", JSON.stringify(action.payload));
      return {
        ...state,
        orders: action.payload,
      };

    case "ADD_ORDER": {
      const updated = [action.payload, ...state.orders];
      localStorage.setItem("admin_orders", JSON.stringify(updated));
      return {
        ...state,
        orders: updated,
      };
    }

    case "UPDATE_ORDER": {
      const updated = state.orders.map((item) =>
        item.id === action.payload.id ? action.payload : item,
      );
      localStorage.setItem("admin_orders", JSON.stringify(updated));
      return {
        ...state,
        orders: updated,
      };
    }

    case "DELETE_ORDER": {
      const updated = state.orders.filter((item) => item.id !== action.payload);
      localStorage.setItem("admin_orders", JSON.stringify(updated));
      return {
        ...state,
        orders: updated,
      };
    }

    case "UPDATE_ORDER_STATUS": {
      const updated = state.orders.map((item) =>
        item.id === action.payload.id
          ? { ...item, status: action.payload.status }
          : item,
      );
      localStorage.setItem("admin_orders", JSON.stringify(updated));
      return {
        ...state,
        orders: updated,
      };
    }

    // ==========================
    // RATINGS
    // ==========================

    case "SET_RATINGS":
      localStorage.setItem("admin_ratings", JSON.stringify(action.payload));
      return {
        ...state,
        ratings: action.payload,
      };

    case "ADD_RATING": {
      const updated = [action.payload, ...state.ratings];
      localStorage.setItem("admin_ratings", JSON.stringify(updated));
      return {
        ...state,
        ratings: updated,
      };
    }

    case "UPDATE_RATING": {
      const updated = state.ratings.map((item) =>
        item.id === action.payload.id ? action.payload : item,
      );
      localStorage.setItem("admin_ratings", JSON.stringify(updated));
      return {
        ...state,
        ratings: updated,
      };
    }

    case "DELETE_RATING": {
      const updated = state.ratings.filter(
        (item) => item.id !== action.payload,
      );
      localStorage.setItem("admin_ratings", JSON.stringify(updated));
      return {
        ...state,
        ratings: updated,
      };
    }

    // ==========================
    // LOADING
    // ==========================

    case "SET_LOADING":
      return {
        ...state,
        loading: action.payload,
      };

    case "SET_ERROR":
      return {
        ...state,
        error: action.payload,
      };

    default:
      return state;
  }
}
