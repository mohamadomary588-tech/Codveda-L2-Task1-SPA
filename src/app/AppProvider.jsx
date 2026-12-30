import { InquiryProvider } from "../context/InquiryContext.jsx";
import { ThemeProvider } from "../context/ThemeContext.jsx";

export default function AppProvider({ children }) {
  return (
    <ThemeProvider>
      <InquiryProvider>{children}</InquiryProvider>
    </ThemeProvider>
  );
}
