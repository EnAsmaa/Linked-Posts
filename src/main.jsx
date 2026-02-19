import { createRoot } from "react-dom/client";
import { HeroUIProvider } from "@heroui/react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";
import "./index.css";
import App from "./App.jsx";
import UserContextProvider from "./Context/AuthContext.jsx";

// export const queryClient = new QueryClient();
export const queryClient = new QueryClient();

createRoot(document.getElementById("root")).render(
  <QueryClientProvider client={queryClient}>
    <HeroUIProvider>
      <UserContextProvider>
        <App />
        <ReactQueryDevtools />
      </UserContextProvider>
    </HeroUIProvider>
  </QueryClientProvider>,
);
