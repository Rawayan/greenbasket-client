import { BrowserRouter } from "react-router-dom";

import AppRoutes from "./routes/AppRoutes";
import ErrorBoundary from "./components/routing/ErrorBoundary";
import ScrollToTop from "./components/routing/ScrollToTop";

function App() {
  return (
    <ErrorBoundary>
      <BrowserRouter>
        <ScrollToTop />
        <AppRoutes />
      </BrowserRouter>
    </ErrorBoundary>
  );
}

export default App;
