import { useEffect, useState } from "react";
import { getJson } from "../services/api.js";

// Card showing one service: its name, its address, and whether it replied.
export default function ServiceStatus({ name, baseUrl, healthPath }) {
  const fullUrl = `${baseUrl}${healthPath}`;
  const [state, setState] = useState({ status: "checking", message: "" });

  useEffect(() => {
    // "cancelled" stops an old request from updating the card after the component has changed.
    let cancelled = false;

    getJson(fullUrl)
      .then((data) => {
        if (!cancelled) setState({ status: "online", message: data.message });
      })
      .catch((error) => {
        if (!cancelled) setState({ status: "offline", message: error.message });
      });

    return () => {
      cancelled = true;
    };
  }, [fullUrl]);

  const labels = {
    checking: "Checking...",
    online: "Online",
    offline: "Offline",
  };

  return (
    <article className={`status-card status-${state.status}`}>
      <h2>{name}</h2>
      <p className="service-url">{fullUrl}</p>
      <p className="status-label">{labels[state.status]}</p>
      {state.message && <p className="status-message">{state.message}</p>}
    </article>
  );
}