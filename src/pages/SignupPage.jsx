import { useState } from "react";
import { useNavigate } from "react-router-dom";
import AuthPageLayout from "../components/AuthPageLayout.jsx";
import { apiRequest } from "../lib/api.js";

const signupConfig = {
  action: "Create account",
  eyebrow: "Auwal Monogram",
  storyHeading: "Make it your own.",
  storyDescription: "Create an account to explore pieces chosen for your personal style.",
  formHeading: "Join Auwal Monogram.",
  formDescription: "A few details and you’re all set.",
  fields: [
    { id: "name", label: "Full name", placeholder: "Your name", autoComplete: "name" },
    { id: "email", label: "Email address", type: "email", placeholder: "you@example.com", autoComplete: "email" },
    { id: "password", label: "Password", type: "password", placeholder: "At least 8 characters", autoComplete: "new-password" },
    { id: "confirm-password", label: "Confirm password", type: "password", placeholder: "Enter your password again", autoComplete: "new-password" },
  ],
  footnote: "By creating an account, you agree to our Terms of Service and Privacy Policy.",
  switchText: "Already have an account?",
  switchLabel: "Sign in",
  switchTo: "/login",
};

function SignupPage() {
  const navigate = useNavigate();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [status, setStatus] = useState(null);

  async function handleSignup(event) {
    const formData = new FormData(event.currentTarget);
    setIsSubmitting(true);
    setStatus(null);

    try {
      await apiRequest("/api/users/signup", {
        method: "POST",
        body: JSON.stringify({
          username: formData.get("username"),
          email: formData.get("email"),
          password: formData.get("password"),
        }),
      });
      setStatus({ type: "success", message: "Account created. You can now sign in." });
      navigate("/login", { replace: true });
    } catch (error) {
      setStatus({ type: "error", message: error.message });
    } finally {
      setIsSubmitting(false);
    }
  }

  const config = {
    ...signupConfig,
    fields: [
      { id: "username", label: "Username", placeholder: "Choose a username (5–20 characters)", autoComplete: "username", minLength: 5, maxLength: 20 },
      ...signupConfig.fields.filter((field) => field.id !== "name"),
    ].map((field) =>
      field.id === "password" ? { ...field, minLength: 6 } : field,
    ),
  };

  return (
    <AuthPageLayout
      config={config}
      onSubmit={handleSignup}
      isSubmitting={isSubmitting}
      status={status}
    />
  );
}

export default SignupPage;
