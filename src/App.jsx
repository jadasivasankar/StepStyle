
import {
  Routes,
  Route,
  Navigate,
  useLocation
} from 'react-router-dom';

import { useStore } from './context/StoreContext.jsx';

import CustomerLayout from './components/CustomerLayout.jsx';
import Toasts from './components/Toasts.jsx';

import Home from './pages/Home.jsx';
import Shop from './pages/Shop.jsx';
import Product from './pages/Product.jsx';
import Cart from './pages/Cart.jsx';
import Checkout from './pages/Checkout.jsx';
import Orders from './pages/Orders.jsx';
import Login from './pages/Login.jsx';
import Wishlist from './pages/Wishlist.jsx';

import AdminLogin from './admin/AdminLogin.jsx';
import AdminLayout from './admin/AdminLayout.jsx';
import Dashboard from './admin/Dashboard.jsx';
import AdminProducts from './admin/AdminProducts.jsx';
import AdminOrders from './admin/AdminOrders.jsx';
import Customers from './admin/Customers.jsx';

/* ============================
   CUSTOMER ROUTE GUARD
============================ */

const RequireCustomer = ({ children }) => {
  const { customer } = useStore();
  const loc = useLocation();

  return customer
    ? children
    : (
      <Navigate
        to="/login"
        state={{ from: loc.pathname }}
        replace
      />
    );
};

/* ============================
   ADMIN ROUTE GUARD
============================ */

const RequireAdmin = ({ children }) => {
  const { isAdmin } = useStore();

  return isAdmin
    ? children
    : <Navigate to="/admin/login" replace />;
};

/* ============================
   MAIN APP COMPONENT
============================ */

export default function App() {
  const location = useLocation();

  return (
    <>
      <Routes location={location}>

        {/* ============================
            CUSTOMER SIDE
        ============================ */}

        <Route element={<CustomerLayout />}>

          <Route
            path="/"
            element={<Home />}
          />

          <Route
            path="/shop"
            element={<Shop />}
          />

          <Route
            path="/product/:id"
            element={<Product />}
          />

          <Route
            path="/cart"
            element={<Cart />}
          />

          <Route
            path="/wishlist"
            element={<Wishlist />}
          />

          <Route
            path="/checkout"
            element={
              <RequireCustomer>
                <Checkout />
              </RequireCustomer>
            }
          />

          <Route
            path="/orders"
            element={
              <RequireCustomer>
                <Orders />
              </RequireCustomer>
            }
          />

          <Route
            path="/login"
            element={<Login />}
          />

        </Route>

        {/* ============================
            ADMIN SIDE
        ============================ */}

        <Route
          path="/admin/login"
          element={<AdminLogin />}
        />

        <Route
          path="/admin"
          element={
            <RequireAdmin>
              <AdminLayout />
            </RequireAdmin>
          }
        >

          <Route
            index
            element={
              <Navigate
                to="dashboard"
                replace
              />
            }
          />

          <Route
            path="dashboard"
            element={<Dashboard />}
          />

          <Route
            path="products"
            element={<AdminProducts />}
          />

          <Route
            path="orders"
            element={<AdminOrders />}
          />

          <Route
            path="customers"
            element={<Customers />}
          />

        </Route>

        {/* ============================
            PAGE NOT FOUND
        ============================ */}

        <Route
          path="*"
          element={<Navigate to="/" replace />}
        />

      </Routes>

      {/* TOAST NOTIFICATIONS */}
      <Toasts />

    </>
  );
}
