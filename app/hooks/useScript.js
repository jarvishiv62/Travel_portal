import { useEffect, useState } from "react";

/**
 * Dynamically loads an external script into the document.
 *
 * @param {string} src - The script URL to load
 * @param {string} id - Optional unique ID for the script tag to avoid duplicates
 * @returns {string} status - 'idle' | 'loading' | 'ready' | 'error'
 */
export default function useScript(src, id) {
  const [status, setStatus] = useState(src ? "loading" : "idle");

  useEffect(() => {
    if (!src) {
      setStatus("idle");
      return;
    }

    // Check if script with this ID already exists
    let script = id ? document.getElementById(id) : null;

    if (script) {
      setStatus("ready");
      return;
    }

    // Create new script
    script = document.createElement("script");
    script.src = src;
    if (id) script.id = id;
    script.async = true;

    // Handlers
    const onLoad = () => setStatus("ready");
    const onError = () => setStatus("error");

    script.addEventListener("load", onLoad);
    script.addEventListener("error", onError);

    document.body.appendChild(script);

    // Cleanup
    return () => {
      script.removeEventListener("load", onLoad);
      script.removeEventListener("error", onError);
    };
  }, [src, id]);

  return status;
}
