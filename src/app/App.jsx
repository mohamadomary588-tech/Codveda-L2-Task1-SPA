import ErrorBoundary from "../components/layout/ErrorBoundary.jsx";
import AppProvider from "./AppProvider.jsx";
import AppRoutes from "./routes.jsx";

export default function App() {
  return (
    <ErrorBoundary scope="app">
      <AppProvider>
        <AppRoutes />
      </AppProvider>
    </ErrorBoundary>
  );
}
