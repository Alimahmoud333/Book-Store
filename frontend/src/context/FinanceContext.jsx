import { createContext, useContext, useReducer } from "react";
import financeReducer from "../reducers/financeReducer";

const FinanceContext = createContext();
const FinanceDispatchContext = createContext();

const initialState = {
  dashboard: JSON.parse(localStorage.getItem("finance_dashboard")) || {
    total_orders: 0,
    total_payments: 0,
    total_customers: 0,
    pending_payments: 0,
    paid_payments: 0,
    failed_payments: 0,
    total_sales: 0,
    recent_payments: [],
  },

  payments: JSON.parse(localStorage.getItem("finance_payments")) || [],
  orders: JSON.parse(localStorage.getItem("finance_orders")) || [],

  loading: false,
  error: null,
};

export function FinanceProvider({ children }) {
  const [state, dispatch] = useReducer(financeReducer, initialState);

  return (
    <FinanceContext.Provider value={state}>
      <FinanceDispatchContext.Provider value={dispatch}>
        {children}
      </FinanceDispatchContext.Provider>
    </FinanceContext.Provider>
  );
}

export const useFinance = () => useContext(FinanceContext);
export const useFinanceDispatch = () => useContext(FinanceDispatchContext);
