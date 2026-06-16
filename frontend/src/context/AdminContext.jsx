import { createContext, useContext, useReducer } from "react";

import adminReducer from "../reducers/adminReducer";

const AdminContext = createContext();

const AdminDispatchContext = createContext();

const initialState = {
  categories: JSON.parse(localStorage.getItem("admin_categories")) || [],

  authors: JSON.parse(localStorage.getItem("admin_authors")) || [],

  books: JSON.parse(localStorage.getItem("admin_books")) || [],

  users: JSON.parse(localStorage.getItem("admin_users")) || [],

  storeLocations:
    JSON.parse(localStorage.getItem("admin_store_locations")) || [],

  orders: JSON.parse(localStorage.getItem("admin_orders")) || [],

  dashboard: JSON.parse(localStorage.getItem("admin_dashboard")) || {
    total_users: 0,
    total_books: 0,
    total_orders: 0,
    total_sales: 0,
  },

  ratings: JSON.parse(localStorage.getItem("admin_ratings")) || [],

  loading: false,

  error: null,
};

export function AdminProvider({ children }) {
  const [state, dispatch] = useReducer(adminReducer, initialState);

  return (
    <AdminContext.Provider value={state}>
      <AdminDispatchContext.Provider value={dispatch}>
        {children}
      </AdminDispatchContext.Provider>
    </AdminContext.Provider>
  );
}

export const useAdmin = () => useContext(AdminContext);

export const useAdminDispatch = () => useContext(AdminDispatchContext);
