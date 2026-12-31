import { useState } from "react";
import { useNavigate } from "react-router-dom";
import AuthPageLayout from "../components/AuthPageLayout.jsx";
import { apiRequest } from "../lib/api.js";

const loginConfig = {
  action: "Sign in",
  eyebrow: "Welcome back",
  storyHeading: "Your style is waiting.",
  storyDescription: "Sign in to return to your Auwal Monogram account.",
  formHeading: "Welcome back.",
  formDescription: "Enter your details below to sign in.",
  fields: [
    {
      id: "username",
      label: "username",
      type: "text",
      placeholder: "sulaiman11",
      autoComplete: "username",
    },
    {
      id: "password",
      label: "Password",
      type: "password",
      placeholder: "Enter your password",
      autoComplete: "current-password",
    },
  ],
  showRemember: true,
  switchText: "New around here?",
  switchLabel: "Create an account",
  switchTo: "/signup",
};

function LoginPage() {
  const navigate = useNavigate();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [status, setStatus] = useState(null);

  async function handleLogin(event) {
    const formData = new FormData(event.currentTarget);
    setIsSubmitting(true);
    setStatus(null);

    try {
      await apiRequest("/api/users/login", {
        method: "POST",
        body: JSON.stringify({
          username: formData.get("username"),
          password: formData.get("password"),
        }),
      });
      navigate("/", { replace: true });
    } catch (error) {
      setStatus({ type: "error", message: error.message });
    } finally {
      setIsSubmitting(false);
    }
  }

  const config = {
    ...loginConfig,
    fields: [
      { id: "username", label: "Username", placeholder: "Your username", autoComplete: "username", minLength: 5 },
      { ...loginConfig.fields.find((field) => field.id === "password"), minLength: 6 },
    ],
  };

  return (
    <AuthPageLayout
      config={config}
      onSubmit={handleLogin}
      isSubmitting={isSubmitting}
      status={status}
    />
  );
}

export default LoginPage;
