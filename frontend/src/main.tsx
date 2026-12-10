import React from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { HelmetProvider } from "react-helmet-async";
import SessionWraper from "./app/providers/SessionWrapper";
import Providers from "./app/providers/Providers";
import SiteMain from "./components/layout/SiteMain";
import AppRoutes from "./app/routes/AppRoutes";
import "@fontsource-variable/inter";
import "@fontsource-variable/kumbh-sans";
import "./styles/globals.css";
import "./styles/typography.css";

const rootElement = document.getElementById("root");

if (!rootElement) {
  throw new Error("Missing root element.");
}

createRoot(rootElement).render(
  <React.StrictMode>
    <HelmetProvider>
      <BrowserRouter>
        <SessionWraper>
          <Providers>
            <SiteMain>
              <AppRoutes />
            </SiteMain>
          </Providers>
        </SessionWraper>
      </BrowserRouter>
    </HelmetProvider>
  </React.StrictMode>,
);
