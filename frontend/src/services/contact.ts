import { api, getApiErrorMessage } from "./api";
import type { ContactFormPayload } from "../types/portfolio";

export async function sendContactMessage(payload: ContactFormPayload) {
  try {
    const response = await api.post("/contact", payload);
    return response.data;
  } catch (error) {
    throw new Error(getApiErrorMessage(error, "The message could not be sent. Please try again."));
  }
}
