import { REQUEST_TIMEOUT_MS } from "../utils/constants.js";

// Sends a GET request and returns the parsed JSON.
// Throws a readable Error if the server is down, slow, or returns a bad status.
export async function getJson(url) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);

  try {
    const response = await fetch(url, {
      method: "GET",
      headers: { Accept: "application/json" },
      signal: controller.signal,
    });

    if (!response.ok) {
      throw new Error(`Server replied with status ${response.status}`);
    }

    return await response.json();
  } catch (error) {
    if (error.name === "AbortError") {
      throw new Error("No reply within the time limit");
    }
    if (error instanceof TypeError) {
      throw new Error("Could not connect. Is the service running?");
    }
    throw error;
  } finally {
    clearTimeout(timer);
  }
}