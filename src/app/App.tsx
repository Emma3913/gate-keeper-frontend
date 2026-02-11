import { Toaster } from "@/shared/components/ui/toaster";
import { Toaster as Sonner } from "@/shared/components/ui/sonner";
import { TooltipProvider } from "@/shared/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "../shared/pages/Index";
import NotFound from "../shared/pages/NotFound";
import Users from "@/shared/pages/Users";
import Permissions from "@/shared/pages/Permissions";
import Roles from "@/shared/pages/Roles";
import Settings from "@/shared/pages/Settings";
import DashboardViewInitial from "@/shared/pages/DashboardViewInitial";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          {/* Layout */}
          <Route path="/" element={<Index />}>

            {/* Rutas hijas */}
            <Route index element={<DashboardViewInitial />} />
            <Route path="roles" element={<Roles />} />
            <Route path="users" element={<Users />} />
            <Route path="permissions" element={<Permissions />} />
            <Route path="settings" element={<Settings />} />

          </Route>
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
