import type { ContactFormPayload } from "../types/portfolio";

const DEFAULT_API_BASE_URL = "http://localhost:8080/api";

function getApiBaseUrl() {
  return (import.meta.env.VITE_API_BASE_URL ?? DEFAULT_API_BASE_URL).replace(/\/$/, "");
}

export async function sendContactMessage(payload: ContactFormPayload) {
  const response = await fetch(`${getApiBaseUrl()}/contact`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(payload),
  });

  if (!response.ok) {
    let message = "The message could not be sent. Please try again.";

    try {
      const data = (await response.json()) as { message?: string };
      if (data.message) {
        message = data.message;
      }
    } catch {
      // Some APIs return an empty body for errors.
    }

    throw new Error(message);
  }

  if (response.status === 204) {
    return null;
  }

  try {
    return await response.json();
  } catch {
    return null;
  }
}
