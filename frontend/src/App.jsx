import AppRoutes from "./routes/AppRoutes";

import AuthProvider from "./context/AuthContext";

import ToastProvider from "./context/ToastContext";

import ModalProvider from "./context/ModalContext";
import { AdminProvider } from "./context/AdminContext";
import { CustomerProvider } from "./context/CustomerContext";
import { FinanceProvider } from "./context/FinanceContext";
function App() {
  return (
    <AuthProvider>
      <ToastProvider>
        <ModalProvider>
          <AdminProvider>
            <CustomerProvider>
              <FinanceProvider>
                <AppRoutes />
              </FinanceProvider>
            </CustomerProvider>
          </AdminProvider>
        </ModalProvider>
      </ToastProvider>
    </AuthProvider>
  );
}

export default App;
