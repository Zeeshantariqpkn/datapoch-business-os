import React from "react";
import ReactDOM from "react-dom/client";
import "./index.css";

import App from "./App";

import { BusinessProvider } from "./context/BusinessContext";

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <BusinessProvider>
      <App />
    </BusinessProvider>
  </React.StrictMode>
);