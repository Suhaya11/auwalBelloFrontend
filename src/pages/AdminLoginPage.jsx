import { useState } from "react";
import { useNavigate } from "react-router-dom";
import AuthPageLayout from "../components/AuthPageLayout.jsx";
import { apiRequest, getCurrentSession } from "../lib/api.js";

const adminLoginConfig = {
  action: "Sign in to dashboard",
  audience: "admin",
  eyebrow: "Auwal Monogram · store administration",
  storyHeading: "Your store, in good hands.",
  storyDescription: "Sign in to manage Auwal Monogram products, orders, and customer care.",
  formHeading: "Welcome back.",
  formDescription: "Enter your admin credentials below.",
  fields: [
    { id: "username", label: "Username", placeholder: "Your admin username", autoComplete: "username", minLength: 6 },
    { id: "password", label: "Password", type: "password", placeholder: "Enter your password", autoComplete: "current-password", minLength: 6 },
    { id: "auth", label: "Auth code", placeholder: "Enter your authentication code", autoComplete: "one-time-code", minLength: 6 },
    { id: "secret", label: "Admin secret", type: "password", placeholder: "Enter your admin secret", autoComplete: "off", minLength: 6 },
  ],
  switchText: "Admin accounts are created by the store owner.",
};

function AdminLoginPage() {
  const navigate = useNavigate();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [status, setStatus] = useState(null);

  async function handleAdminLogin(event) {
    const formData = new FormData(event.currentTarget);
    setIsSubmitting(true);
    setStatus(null);

    try {
      await apiRequest("/api/wannan_path_din_admin_ne/login", {
        method: "POST",
        body: JSON.stringify({
          username: formData.get("username"),
          password: formData.get("password"),
          auth: formData.get("auth"),
          secret: formData.get("secret"),
        }),
      });

      const session = await getCurrentSession();
      if (!session.loggedIn || session.userType !== "admin") {
        throw new Error("The server did not confirm an admin session.");
      }

      navigate("/wannan_path_din_admin_ne/products", { replace: true });
    } catch (error) {
      setStatus({ type: "error", message: error.message });
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <AuthPageLayout
      config={adminLoginConfig}
      isAdmin
      onSubmit={handleAdminLogin}
      isSubmitting={isSubmitting}
      status={status}
    />
  );
}

export default AdminLoginPage;
