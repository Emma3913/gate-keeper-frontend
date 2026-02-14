import React from "react";
import { Button } from "../components/ui/button";
import { Plus } from "lucide-react";
import { RoleCard } from "../components/dashboard/RoleCard";

const RolesPage = () => {
  const roles = [
    {
      name: "Administrador",
      description: "Acceso completo a todas las funcionalidades del sistema",
      usersCount: 3,
      permissionsCount: 24,
      color: "cyan" as const,
    },
    {
      name: "Moderador",
      description: "Gestión de contenido y usuarios con permisos limitados",
      usersCount: 8,
      permissionsCount: 15,
      color: "violet" as const,
    },
    {
      name: "Editor",
      description: "Creación y edición de contenido sin acceso administrativo",
      usersCount: 12,
      permissionsCount: 10,
      color: "emerald" as const,
    },
    {
      name: "Viewer",
      description: "Acceso de solo lectura a contenido autorizado",
      usersCount: 45,
      permissionsCount: 5,
      color: "amber" as const,
    },
  ];

  return (
    <section>
      <div className="flex items-center justify-between mb-4">
        <div>
          <h2 className="text-lg font-semibold text-foreground">
            Roles del Sistema
          </h2>
          <p className="text-sm text-muted-foreground">
            Gestiona los roles y sus permisos asociados
          </p>
        </div>
        <Button className="gap-2 bg-gradient-to-r from-primary to-accent hover:opacity-90 text-primary-foreground">
          Nuevo Rol
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {roles.map((role, index) => (
          <RoleCard key={role.name} {...role} delay={0.1 * index} />
        ))}
      </div>
    </section>
  );
};

export default RolesPage;
