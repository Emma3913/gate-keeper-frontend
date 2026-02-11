import { AppSidebar } from "@/shared/components/layout/AppSidebar";
import { Header } from "@/shared/components/layout/Header";
import DashboardViewInitial from "./DashboardViewInitial";
import { Outlet } from "react-router-dom";

const Index = () => {
  return (
    <div className="flex min-h-screen w-full bg-background">
      <AppSidebar />

      <div className="flex-1 flex flex-col min-w-0">
        <Header
          title="Dashboard"
          description="Gestión de roles y permisos"
        />

        <main className="flex-1 p-6 overflow-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default Index;
