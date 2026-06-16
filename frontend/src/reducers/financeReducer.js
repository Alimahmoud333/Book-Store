export default function financeReducer(state, action) {
  switch (action.type) {
    // ==========================
    // DASHBOARD
    // ==========================
    case "SET_DASHBOARD":
      localStorage.setItem("finance_dashboard", JSON.stringify(action.payload));
      return { ...state, dashboard: action.payload };
    // ==========================
    // PAYMENTS
    // ==========================
    case "SET_PAYMENTS":
      localStorage.setItem("finance_payments", JSON.stringify(action.payload));
      return { ...state, payments: action.payload };

    case "UPDATE_PAYMENT": {
      const updated = state.payments.map((p) =>
        p.id === action.payload.id ? action.payload : p,
      );
      localStorage.setItem("finance_payments", JSON.stringify(updated));
      return { ...state, payments: updated };
    }

    case "DELETE_PAYMENT": {
      const updated = state.payments.filter((p) => p.id !== action.payload);
      localStorage.setItem("finance_payments", JSON.stringify(updated));
      return { ...state, payments: updated };
    }

    // ==========================
    // ORDERS
    // ==========================
    case "SET_ORDERS":
      localStorage.setItem("finance_orders", JSON.stringify(action.payload));
      return { ...state, orders: action.payload };

    case "UPDATE_ORDER_STATUS": {
      const updated = state.orders.map((o) =>
        o.id === action.payload.id
          ? { ...o, status: action.payload.status }
          : o,
      );
      localStorage.setItem("finance_orders", JSON.stringify(updated));
      return { ...state, orders: updated };
    }

    default:
      return state;
  }
}
