import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import Store from "./store/Store.jsx";
import { Provider } from "react-redux";
import App from "./App.jsx";
import { HashRouter } from "react-router-dom";
createRoot(document.getElementById("root")).render(
  <StrictMode>
    <Provider store={Store}>
      <HashRouter>
        <App />
      </HashRouter>
    </Provider>
  </StrictMode>
);
