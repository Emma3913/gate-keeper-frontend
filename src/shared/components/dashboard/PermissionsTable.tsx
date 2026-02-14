import { motion } from "framer-motion";
import { Check, X, Key } from "lucide-react";
import { cn } from "@/app/lib/utils";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/shared/components/ui/table";
import { Badge } from "../ui/badge";

interface Permission {
  id: string;
  name: string;
  description: string;
  module: string;
  roles: {
    admin: boolean;
    moderator: boolean;
    editor: boolean;
    viewer: boolean;
  };
}

const permissions: Permission[] = [
  {
    id: "1",
    name: "users.create",
    description: "Crear nuevos usuarios",
    module: "Usuarios",
    roles: { admin: true, moderator: true, editor: false, viewer: false },
  },
  {
    id: "2",
    name: "users.edit",
    description: "Editar usuarios existentes",
    module: "Usuarios",
    roles: { admin: true, moderator: true, editor: true, viewer: false },
  },
  {
    id: "3",
    name: "users.delete",
    description: "Eliminar usuarios",
    module: "Usuarios",
    roles: { admin: true, moderator: false, editor: false, viewer: false },
  },
  {
    id: "4",
    name: "roles.manage",
    description: "Gestionar roles y permisos",
    module: "Sistema",
    roles: { admin: true, moderator: false, editor: false, viewer: false },
  },
  {
    id: "5",
    name: "content.publish",
    description: "Publicar contenido",
    module: "Contenido",
    roles: { admin: true, moderator: true, editor: true, viewer: false },
  },
  {
    id: "6",
    name: "content.view",
    description: "Ver contenido",
    module: "Contenido",
    roles: { admin: true, moderator: true, editor: true, viewer: true },
  },
];

const roleColumns = [
  { key: "admin" as const, label: "Admin", color: "text-primary" },
  { key: "moderator" as const, label: "Moderador", color: "text-accent" },
  { key: "editor" as const, label: "Editor", color: "text-success" },
  { key: "viewer" as const, label: "Viewer", color: "text-warning" },
];

const moduleColors: Record<string, string> = {
  Usuarios: "bg-primary/20 text-primary border-primary/30",
  Sistema: "bg-accent/20 text-accent border-accent/30",
  Contenido: "bg-success/20 text-success border-success/30",
};

export function PermissionsTable() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.3 }}
      className="rounded-xl border border-border/50 bg-card overflow-hidden"
    >
      <div className="p-5 border-b border-border/50">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-lg bg-primary/10">
            <Key className="w-5 h-5 text-primary" />
          </div>
          <div>
            <h3 className="font-semibold text-foreground">
              Matriz de Permisos
            </h3>
            <p className="text-sm text-muted-foreground">
              Permisos asignados por rol
            </p>
          </div>
        </div>
      </div>

      <div className="overflow-x-auto">
        <Table>
          <TableHeader>
            <TableRow className="hover:bg-transparent border-border/50">
              <TableHead className="text-muted-foreground font-medium">
                Permiso
              </TableHead>
              <TableHead className="text-muted-foreground font-medium">
                Módulo
              </TableHead>
              {roleColumns.map((role) => (
                <TableHead
                  key={role.key}
                  className={cn("text-center font-medium", role.color)}
                >
                  {role.label}
                </TableHead>
              ))}
            </TableRow>
          </TableHeader>
          <TableBody>
            {permissions.map((permission, index) => (
              <motion.tr
                key={permission.id}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.3, delay: 0.1 * index }}
                className="border-border/50 hover:bg-secondary/30 transition-colors"
              >
                <TableCell>
                  <div>
                    <code className="text-sm font-mono text-foreground bg-secondary/50 px-2 py-0.5 rounded">
                      {permission.name}
                    </code>
                    <p className="text-xs text-muted-foreground mt-1">
                      {permission.description}
                    </p>
                  </div>
                </TableCell>
                <TableCell>
                  <Badge
                    variant="outline"
                    className={cn("text-xs", moduleColors[permission.module])}
                  >
                    {permission.module}
                  </Badge>
                </TableCell>
                {roleColumns.map((role) => (
                  <TableCell key={role.key} className="text-center">
                    {permission.roles[role.key] ? (
                      <div className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-success/20">
                        <Check className="w-4 h-4 text-success" />
                      </div>
                    ) : (
                      <div className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-destructive/10">
                        <X className="w-4 h-4 text-destructive/50" />
                      </div>
                    )}
                  </TableCell>
                ))}
              </motion.tr>
            ))}
          </TableBody>
        </Table>
      </div>
    </motion.div>
  );
}
