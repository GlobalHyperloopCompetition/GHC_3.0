import React from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { HelmetProvider } from "react-helmet-async";
import SessionWraper from "../../components/SessionWraper";
import Providers from "../../app/Provider";
import SiteMain from "../../components/SiteMain";
import AppRoutes from "./routes/AppRoutes";
import "@fontsource-variable/inter";
import "@fontsource-variable/kumbh-sans";
import "../../app/globals.css";
import "./styles.css";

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
