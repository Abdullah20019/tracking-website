import React from "react";
declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
    dataLayer?: unknown[];
  }
}
export function Analytics() {
  const [on, set] = React.useState(false);
  React.useEffect(() => {
    try {
      if (localStorage.getItem("pt-stats") !== "yes") return;
    } catch {
      return;
    }
    set(true);
    const id = import.meta.env.VITE_GA_MEASUREMENT_ID;
    if (
      !id ||
      location.hostname !== "www.paktrack.xyz" ||
      location.search ||
      location.hash
    )
      return;
    window.dataLayer = [];
    window.gtag = function () {
      window.dataLayer.push(arguments);
    };
    window.gtag("js", new Date());
    window.gtag("config", id, {
      page_location: location.origin + location.pathname,
      page_referrer: "",
      allow_google_signals: false,
    });
    const s = document.createElement("script");
    s.async = true;
    s.src = "https://www.googletagmanager.com/gtag/js?id=" + id;
    document.head.append(s);
  }, []);
  return (
    <button
      onClick={() => {
        try {
          localStorage.setItem("pt-stats", on ? "no" : "yes");
          location.reload();
        } catch {
          alert("Site storage is unavailable.");
        }
      }}
    >
      {on ? "Disable analytics" : "Allow analytics"}
    </button>
  );
}
