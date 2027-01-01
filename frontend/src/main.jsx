import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import "./index.css";
import { UserProvider } from "./services/UserContext";
import { WatchlistProvider } from "./services/WatchlistContext";
import { ThemeProvider } from "./services/ThemeContext";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <ThemeProvider>
      <UserProvider>
        <WatchlistProvider>
          <App />
        </WatchlistProvider>
      </UserProvider>
    </ThemeProvider>
  </React.StrictMode>
);