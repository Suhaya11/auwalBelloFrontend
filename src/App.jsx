import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import SiteHeader from "./components/SiteHeader.jsx";
import StoreFooter from "./components/StoreFooter.jsx";
import RequireRole from "./components/RequireRole.jsx";
import GuestOnlyRoute from "./components/GuestOnlyRoute.jsx";
import StorefrontRoute from "./components/StorefrontRoute.jsx";
import AboutDeveloperPage from "./pages/AboutDeveloperPage.jsx";
import AdminAddProductPage from "./pages/AdminAddProductPage.jsx";
import AdminEditProductPage from "./pages/AdminEditProductPage.jsx";
import AdminLoginPage from "./pages/AdminLoginPage.jsx";
import AdminMessagesPage from "./pages/AdminMessagesPage.jsx";
import AdminOrdersPage from "./pages/AdminOrdersPage.jsx";
import AdminProductsPage from "./pages/AdminProductsPage.jsx";
import AdminNotificationsPage from "./pages/AdminNotificationsPage.jsx";
import CartPage from "./pages/CartPage.jsx";
import HomePage from "./pages/HomePage.jsx";
import LoginPage from "./pages/LoginPage.jsx";
import MessagesPage from "./pages/MessagesPage.jsx";
import NotificationsPage from "./pages/NotificationsPage.jsx";
import OrdersPage from "./pages/OrdersPage.jsx";
import SignupPage from "./pages/SignupPage.jsx";

function App() {
  return (
    <BrowserRouter>
      <SiteHeader />
      <Routes>
        <Route
          path="/"
          element={<StorefrontRoute><HomePage /></StorefrontRoute>}
        />
        <Route
          path="/about"
          element={<StorefrontRoute><AboutDeveloperPage /></StorefrontRoute>}
        />
        <Route
          path="/signup"
          element={<GuestOnlyRoute audience="users"><SignupPage /></GuestOnlyRoute>}
        />
        <Route
          path="/login"
          element={<GuestOnlyRoute audience="users"><LoginPage /></GuestOnlyRoute>}
        />
        <Route
          path="/my-cart"
          element={<RequireRole role="users"><CartPage /></RequireRole>}
        />
        <Route
          path="/my-orders"
          element={<RequireRole role="users"><OrdersPage /></RequireRole>}
        />
        <Route
          path="/messages"
          element={<RequireRole role="users"><MessagesPage /></RequireRole>}
        />
        <Route
          path="/notifications"
          element={<RequireRole role="users"><NotificationsPage /></RequireRole>}
        />

        {/* All admin screens use the requested admin-only URL prefix. */}
        <Route
          path="/wannan_path_din_admin_ne/login"
          element={<GuestOnlyRoute audience="admin"><AdminLoginPage /></GuestOnlyRoute>}
        />
        <Route
          path="/wannan_path_din_admin_ne/products"
          element={<RequireRole role="admin"><AdminProductsPage /></RequireRole>}
        />
        <Route
          path="/wannan_path_din_admin_ne/products/new"
          element={<RequireRole role="admin"><AdminAddProductPage /></RequireRole>}
        />
        <Route
          path="/wannan_path_din_admin_ne/products/:id/edit"
          element={<RequireRole role="admin"><AdminEditProductPage /></RequireRole>}
        />
        <Route
          path="/wannan_path_din_admin_ne/orders"
          element={<RequireRole role="admin"><AdminOrdersPage /></RequireRole>}
        />
        <Route
          path="/wannan_path_din_admin_ne/messages"
          element={<RequireRole role="admin"><AdminMessagesPage /></RequireRole>}
        />
        <Route
          path="/wannan_path_din_admin_ne/messages/:userId"
          element={<RequireRole role="admin"><AdminMessagesPage /></RequireRole>}
        />
        <Route
          path="/wannan_path_din_admin_ne/notifications"
          element={<RequireRole role="admin"><AdminNotificationsPage /></RequireRole>}
        />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
      <StoreFooter />
    </BrowserRouter>
  );
}

export default App;
