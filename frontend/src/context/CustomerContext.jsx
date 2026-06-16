import { createContext, useContext, useReducer } from "react";
import customerReducer from "../reducers/customerReducer";

const CustomerContext = createContext();
const CustomerDispatchContext = createContext();

const initialState = {
  books: JSON.parse(localStorage.getItem("customer_books")) || [],
  categories: JSON.parse(localStorage.getItem("customer_categories")) || [],
  authors: JSON.parse(localStorage.getItem("customer_authors")) || [],
  storeLocations:
    JSON.parse(localStorage.getItem("customer_store_locations")) || [],
  cart: JSON.parse(localStorage.getItem("customer_cart")) || [],
  orders: JSON.parse(localStorage.getItem("customer_orders")) || [],
  ratings: JSON.parse(localStorage.getItem("customer_ratings")) || [],
  aiChat: [],
};

export function CustomerProvider({ children }) {
  const [state, dispatch] = useReducer(customerReducer, initialState);

  return (
    <CustomerContext.Provider value={state}>
      <CustomerDispatchContext.Provider value={dispatch}>
        {children}
      </CustomerDispatchContext.Provider>
    </CustomerContext.Provider>
  );
}

export const useCustomer = () => useContext(CustomerContext);
export const useCustomerDispatch = () => useContext(CustomerDispatchContext);
