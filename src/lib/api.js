export const serverUrl = (import.meta.env.VITE_ROOT_URL || "").replace(
  /\/+$/,
  "",
);

// All backend calls go through this helper so errors and session cookies are handled the same way.
export async function apiRequest(path, options = {}) {
  if (!serverUrl) {
    throw new Error("VITE_ROOT_URL is missing from the frontend .env file.");
  }

  const headers = new Headers(options.headers);
  const isFormData = options.body instanceof FormData;
  if (options.body && !isFormData && !headers.has("Content-Type")) {
    headers.set("Content-Type", "application/json");
  }

  const response = await fetch(`${serverUrl}${path}`, {
    ...options,
    headers,
    credentials: "include",
  });
  const responseText = await response.text();
  let data = null;

  if (responseText) {
    try {
      data = JSON.parse(responseText);
    } catch {
      data = responseText;
    }
  }

  if (!response.ok || (data && typeof data === "object" && data.err)) {
    const message =
      data && typeof data === "object"
        ? data.err || data.message
        : typeof data === "string"
          ? data
          : null;
    throw new Error(message || `Request failed (HTTP ${response.status}).`);
  }

  return data;
}

export async function getCurrentSession() {
  return apiRequest("/i");
}
