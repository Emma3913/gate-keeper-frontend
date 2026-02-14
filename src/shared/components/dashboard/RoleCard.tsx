import { motion } from "framer-motion";
import { Shield, Users, MoreVertical, Edit, Trash2 } from "lucide-react";
import { cn } from "@/app/lib/utils";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/shared/components/ui/dropdown-menu";
import { Badge } from "@/shared/components/ui/badge";

interface RoleCardProps {
  name: string;
  description: string;
  usersCount: number;
  permissionsCount: number;
  color: "cyan" | "violet" | "emerald" | "amber" | "rose";
  delay?: number;
}

const colorVariants = {
  cyan: {
    bg: "bg-primary/10",
    border: "border-primary/30",
    icon: "text-primary",
    badge: "bg-primary/20 text-primary border-primary/30",
  },
  violet: {
    bg: "bg-accent/10",
    border: "border-accent/30",
    icon: "text-accent",
    badge: "bg-accent/20 text-accent border-accent/30",
  },
  emerald: {
    bg: "bg-success/10",
    border: "border-success/30",
    icon: "text-success",
    badge: "bg-success/20 text-success border-success/30",
  },
  amber: {
    bg: "bg-warning/10",
    border: "border-warning/30",
    icon: "text-warning",
    badge: "bg-warning/20 text-warning border-warning/30",
  },
  rose: {
    bg: "bg-destructive/10",
    border: "border-destructive/30",
    icon: "text-destructive",
    badge: "bg-destructive/20 text-destructive border-destructive/30",
  },
};

export function RoleCard({
  name,
  description,
  usersCount,
  permissionsCount,
  color,
  delay = 0,
}: RoleCardProps) {
  const colors = colorVariants[color];

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.3, delay }}
      whileHover={{ y: -4, transition: { duration: 0.2 } }}
      className={cn(
        "group relative rounded-xl border p-5 transition-all duration-300",
        "bg-card hover:border-primary/50",
        colors.border,
      )}
    >
      {/* Header */}
      <div className="flex items-start justify-between mb-4">
        <div className={cn("p-2.5 rounded-lg", colors.bg)}>
          <Shield className={cn("w-5 h-5", colors.icon)} />
        </div>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <button className="p-1.5 rounded-lg opacity-0 group-hover:opacity-100 hover:bg-secondary transition-all">
              <MoreVertical className="w-4 h-4 text-muted-foreground" />
            </button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="bg-popover border-border">
            <DropdownMenuItem className="gap-2 cursor-pointer">
              <Edit className="w-4 h-4" /> Editar
            </DropdownMenuItem>
            <DropdownMenuItem className="gap-2 cursor-pointer text-destructive">
              <Trash2 className="w-4 h-4" /> Eliminar
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>

      {/* Content */}
      <h3 className="font-semibold text-foreground mb-1">{name}</h3>
      <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
        {description}
      </p>

      {/* Stats */}
      <div className="flex items-center gap-3">
        <Badge variant="outline" className={cn("gap-1.5", colors.badge)}>
          <Users className="w-3 h-3" />
          {usersCount} usuarios
        </Badge>
        <Badge
          variant="outline"
          className="gap-1.5 bg-secondary/50 text-muted-foreground border-border"
        >
          {permissionsCount} permisos
        </Badge>
      </div>

      {/* Hover glow effect */}
      <div className="absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
        <div className="absolute inset-0 rounded-xl bg-gradient-to-br from-primary/5 to-accent/5" />
      </div>
    </motion.div>
  );
}
