import { StrictMode, type ReactNode } from "react";
import { createRoot } from "react-dom/client";
import { Provider } from "react-redux";
import { BrowserRouter } from "react-router";
import { CssBaseline, GlobalStyles, ThemeProvider } from "@mui/material";
import { StyledEngineProvider } from "@mui/material/styles";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import "./index.css";
import { theme } from "./theme/theme";
import App from "./App";
import { store } from "./app/store";
import { Toaster } from 'react-hot-toast';

function Providers({ children }: { children: ReactNode }) {
  return (
    // 1. Align MUI + Tailwind v4 CSS cascade layers
    <StyledEngineProvider enableCssLayer>
      <GlobalStyles styles="@layer theme, base, mui, components, utilities;" />

      {/* 2. Global Redux store */}
      <Provider store={store}>
        {/* 3. MUI theme, date pickers, and router */}
        <ThemeProvider theme={theme}>
          <LocalizationProvider dateAdapter={AdapterDayjs}>
            <CssBaseline />
            <BrowserRouter>{children}</BrowserRouter>
          </LocalizationProvider>
        </ThemeProvider>
      </Provider>
    </StyledEngineProvider>
  );
}

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <Providers>
       <Toaster position="top-right" />
      <App />
    </Providers>
  </StrictMode>,
);
