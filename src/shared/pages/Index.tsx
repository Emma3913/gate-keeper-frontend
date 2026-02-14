import { AppSidebar } from "../components/layout/AppSidebar";
import { Header } from "../components/layout/Header";
import { Outlet } from "react-router-dom";

export const Index = () => {
  return (
    <div className="flex h-screen w-full bg-background overflow-hidden">
      {/* Sidebar fijo */}
      <AppSidebar />

      {/* Contenedor derecho */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Header fijo */}
        <Header title="Dashboard" description="Gestión de roles y permisos" />

        {/* Solo este hace scroll */}
        <main className="flex-1 overflow-y-auto p-6">
          <Outlet />
        </main>
      </div>
    </div>
  );
};
