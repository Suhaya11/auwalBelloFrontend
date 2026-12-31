import { useEffect, useState } from "react";
import { Navigate } from "react-router-dom";
import { getCurrentSession } from "../lib/api.js";

function GuestOnlyRoute({ audience, children }) {
  const [session, setSession] = useState(null);
  const [hasChecked, setHasChecked] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    let isMounted = true;
    getCurrentSession()
      .then((result) => {
        if (isMounted) setSession(result);
      })
      .catch((requestError) => {
        if (isMounted) setError(requestError.message);
      })
      .finally(() => {
        if (isMounted) setHasChecked(true);
      });

    return () => {
      isMounted = false;
    };
  }, []);

  if (!hasChecked) {
    return (
      <main className="grid min-h-[50vh] place-items-center text-sm text-[#74776e]">
        Checking your session…
      </main>
    );
  }

  if (error) {
    return (
      <main className="mx-auto max-w-xl px-6 py-16 text-center">
        <h1 className="font-serif text-3xl">Could not check your session</h1>
        <p className="mt-3 text-sm text-red-700">{error}</p>
      </main>
    );
  }

  if (session?.loggedIn) {
    if (audience === "admin" && session.userType !== "admin") {
      return <Navigate to="/" replace />;
    }
    if (audience === "users" && session.userType === "admin") {
      return <Navigate to="/wannan_path_din_admin_ne/products" replace />;
    }
    return (
      <Navigate
        to={
          session.userType === "admin"
            ? "/wannan_path_din_admin_ne/products"
            : "/"
        }
        replace
      />
    );
  }

  return children;
}

export default GuestOnlyRoute;
