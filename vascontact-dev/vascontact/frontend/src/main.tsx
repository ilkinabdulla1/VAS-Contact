import React from "react";
import ReactDOM from "react-dom/client";
import "../node_modules/bootstrap/dist/css/bootstrap.min.css";
import "../node_modules/bootstrap/dist/js/bootstrap.bundle";
import "./assets/sass/style.scss";
import "aos/dist/aos.css";
import "animate.css";
import Router from "./Router";
import { ApiEndPointProvider } from "./context/ApiEndPointContext";
import { BuyServiceProvider } from "./context/BuyServiceContext";
import { CartProvider } from "react-use-cart";

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <CartProvider>
      <ApiEndPointProvider>
        <BuyServiceProvider>
          <Router />
        </BuyServiceProvider>
      </ApiEndPointProvider>
    </CartProvider>
  </React.StrictMode>
);
