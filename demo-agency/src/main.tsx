import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { HelmetProvider } from "react-helmet-async";
import { Toaster } from "react-hot-toast";
import { AppProvider } from "./contexts/AppContext";
import App from "./App";
import "./index.css";
import { ErrorBoundary } from "./shared/ErrorBoundary";
import { initGA } from "./lib/analytics";
import { getFaviconUrl } from "./lib/favicon";
import { PackageFormPopupProvider } from "./contexts/PackageFormPopup";

// Update favicon dynamically
const faviconUrl = getFaviconUrl();
console.log("faviconUrl: ", faviconUrl);
if (faviconUrl) {
  const link = document.querySelector<HTMLLinkElement>("link[rel='icon']");
  console.log("link: ", link);
  if (link) {
    link.href = faviconUrl;
  }
}

const gaMeasurementId = import.meta.env.VITE_GA_MEASUREMENT_ID;
if (gaMeasurementId) {
  initGA(gaMeasurementId);
}
createRoot(document.getElementById("root")!).render(
  <ErrorBoundary>
    <HelmetProvider>
      <AppProvider>
        <BrowserRouter>
          <PackageFormPopupProvider>
            <App />
          </PackageFormPopupProvider>
          <Toaster
            position="top-right"
            toastOptions={{
              duration: 6000,
              style: {
                background: "#363636",
                color: "#fff",
              },
              success: {
                duration: 5000,
                style: {
                  background: "#22c55e",
                  color: "#fff",
                },
              },
              error: {
                duration: 5000,
                style: {
                  background: "#ef4444",
                  color: "#fff",
                },
              },
            }}
          />
        </BrowserRouter>
      </AppProvider>
    </HelmetProvider>
  </ErrorBoundary>,
);
