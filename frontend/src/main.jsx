import React, { lazy, Suspense } from "react";
import ReactDOM from "react-dom/client";
import "@fontsource-variable/geist";
import "@fontsource-variable/geist-mono";
import "./index.css";

// Two pages, so no router: /admin loads its own bundle, everything else is the site
const isAdmin = /^\/admin\/?$/.test(window.location.pathname);
const Page = lazy(() => (isAdmin ? import("./admin/AdminApp.jsx") : import("./App.jsx")));

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <Suspense fallback={null}>
      <Page />
    </Suspense>
  </React.StrictMode>
);
