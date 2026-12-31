import { useEffect, useState } from "react";
import { NavLink, useLocation } from "react-router-dom";
import Brand from "./Brand.jsx";
import { getCurrentSession, apiRequest } from "../lib/api.js";

const linkClass = ({ isActive }) =>
  `whitespace-nowrap rounded-md px-3 py-2 text-sm font-medium transition ${
    isActive
      ? "bg-[#edf0e9] text-green"
      : "text-[#5e6259] hover:bg-[#f0efe8] hover:text-ink"
  }`;

function SiteHeader() {
  const location = useLocation();
  const [session, setSession] = useState(null);
  const [checkedPath, setCheckedPath] = useState("");
  const [error, setError] = useState("");
  const sessionChecked = checkedPath === location.pathname;
  const isAdmin = session?.userType === "admin";
  const isLoggedIn = session?.loggedIn === true;
  const isAdminArea = location.pathname.startsWith("/wannan_path_din_admin_ne");

  useEffect(() => {
    let isMounted = true;
    getCurrentSession()
      .then((currentSession) => {
        if (isMounted) {
          setSession(currentSession);
          setCheckedPath(location.pathname);
          setError("");
        }
      })
      .catch((requestError) => {
        if (isMounted) {
          setError(requestError.message);
          setCheckedPath(location.pathname);
        }
      });

    return () => {
      isMounted = false;
    };
  }, [location.pathname]);

  async function handleLogout() {
    try {
      await apiRequest("/api/users/logout", { method: "POST" });
      setSession({ loggedIn: false });
      window.location.assign(
        isAdmin ? "/wannan_path_din_admin_ne/login" : "/",
      );
    } catch (requestError) {
      setError(requestError.message);
    }
  }

  return (
    <header className="sticky top-0 z-40 border-b border-[#e8e7df] bg-paper/95 px-4 py-3 backdrop-blur sm:px-6">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center gap-3">
        <Brand admin={isAdminArea} />

        <nav
          className="flex min-w-0 flex-1 flex-wrap items-center justify-end gap-1"
          aria-label="Main navigation"
        >
          {sessionChecked && !isAdminArea && (!isLoggedIn || !isAdmin) && (
            <NavLink className={linkClass} end to="/">
              Shop
            </NavLink>
          )}

          {sessionChecked && !isAdminArea && (!isLoggedIn || !isAdmin) && (
            <NavLink className={linkClass} to="/about">About</NavLink>
          )}

          {sessionChecked && !isAdminArea && isLoggedIn && !isAdmin && (
            <>
              <NavLink className={linkClass} to="/my-cart">My cart</NavLink>
              <NavLink className={linkClass} to="/my-orders">My orders</NavLink>
              <NavLink className={linkClass} to="/messages">Messages</NavLink>
              <NavLink className={linkClass} to="/notifications">Notifications</NavLink>
            </>
          )}

          {sessionChecked && isAdminArea && isAdmin && (
            <>
              <NavLink className={linkClass} to="/wannan_path_din_admin_ne/products">
                Products
              </NavLink>
              <NavLink className={linkClass} to="/wannan_path_din_admin_ne/products/new">
                Add product
              </NavLink>
              <NavLink className={linkClass} to="/wannan_path_din_admin_ne/orders">
                Orders
              </NavLink>
              <NavLink className={linkClass} to="/wannan_path_din_admin_ne/messages">
                Messages
              </NavLink>
              <NavLink className={linkClass} to="/wannan_path_din_admin_ne/notifications">
                Notifications
              </NavLink>
            </>
          )}

          {sessionChecked && !error && !isAdminArea && !isLoggedIn && (
            <>
              <NavLink className={linkClass} to="/login">Sign in</NavLink>
              <NavLink className={linkClass} to="/signup">Create account</NavLink>
            </>
          )}

          {sessionChecked && isLoggedIn && (
            <button
              className="ml-1 rounded-md border border-[#d9d9d0] px-3 py-2 text-sm font-medium text-[#5e6259] hover:bg-white"
              type="button"
              onClick={handleLogout}
            >
              Sign out
            </button>
          )}
        </nav>
      </div>
      {sessionChecked && error && (
        <p className="mx-auto mt-2 max-w-7xl text-xs text-red-700" role="status">
          Session status unavailable: {error}
        </p>
      )}
      {sessionChecked && isLoggedIn && (
        <div className="mx-auto mt-1 max-w-7xl text-right text-[10px] text-[#85877d]">
          Signed in as {session.user}
        </div>
      )}
    </header>
  );
}

export default SiteHeader;
