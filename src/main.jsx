import React from "react";
import { createRoot } from "react-dom/client";
import App from "./App.jsx";
import ShopContextProvider from "./components/Context/ShopContext.jsx";

class ErrorBoundary extends React.Component {
  state = { error: null };
  static getDerivedStateFromError(error) {
    return { error };
  }
  render() {
    if (this.state.error) return <pre>{this.state.error.toString()}</pre>;
    return this.props.children;
  }
}

createRoot(document.getElementById("root")).render(
  <ErrorBoundary>
    <ShopContextProvider>
      <App />
    </ShopContextProvider>
  </ErrorBoundary>
);
