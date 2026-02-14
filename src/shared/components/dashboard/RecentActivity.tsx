import { motion } from "framer-motion";
import { Activity, UserPlus, Shield, Key, Settings } from "lucide-react";
import { cn } from "@/app/lib/utils";

interface ActivityItem {
  id: string;
  action: string;
  user: string;
  target: string;
  time: string;
  type: "user" | "role" | "permission" | "setting";
}

const activities: ActivityItem[] = [
  {
    id: "1",
    action: "Creó el rol",
    user: "Carlos García",
    target: "Content Manager",
    time: "Hace 5 min",
    type: "role",
  },
  {
    id: "2",
    action: "Asignó permiso",
    user: "Ana Martínez",
    target: "users.edit a Editor",
    time: "Hace 15 min",
    type: "permission",
  },
  {
    id: "3",
    action: "Añadió usuario",
    user: "Sistema",
    target: "María López",
    time: "Hace 1 hora",
    type: "user",
  },
  {
    id: "4",
    action: "Modificó configuración",
    user: "Admin",
    target: "Política de sesiones",
    time: "Hace 2 horas",
    type: "setting",
  },
  {
    id: "5",
    action: "Eliminó rol",
    user: "Carlos García",
    target: "Rol temporal",
    time: "Hace 3 horas",
    type: "role",
  },
];

const typeConfig = {
  user: { icon: UserPlus, color: "text-primary", bg: "bg-primary/20" },
  role: { icon: Shield, color: "text-accent", bg: "bg-accent/20" },
  permission: { icon: Key, color: "text-success", bg: "bg-success/20" },
  setting: { icon: Settings, color: "text-warning", bg: "bg-warning/20" },
};

export function RecentActivity() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.4 }}
      className="rounded-xl border border-border/50 bg-card"
    >
      <div className="p-5 border-b border-border/50">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-lg bg-accent/10">
            <Activity className="w-5 h-5 text-accent" />
          </div>
          <div>
            <h3 className="font-semibold text-foreground">
              Actividad Reciente
            </h3>
            <p className="text-sm text-muted-foreground">
              Últimas acciones del sistema
            </p>
          </div>
        </div>
      </div>

      <div className="divide-y divide-border/50">
        {activities.map((activity, index) => {
          const config = typeConfig[activity.type];
          const Icon = config.icon;

          return (
            <motion.div
              key={activity.id}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.3, delay: 0.1 * index }}
              className="p-4 hover:bg-secondary/30 transition-colors"
            >
              <div className="flex items-start gap-3">
                <div className={cn("p-2 rounded-lg shrink-0", config.bg)}>
                  <Icon className={cn("w-4 h-4", config.color)} />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm text-foreground">
                    <span className="font-medium">{activity.user}</span>
                    <span className="text-muted-foreground">
                      {" "}
                      {activity.action}{" "}
                    </span>
                    <span className="font-medium text-primary">
                      {activity.target}
                    </span>
                  </p>
                  <p className="text-xs text-muted-foreground mt-1">
                    {activity.time}
                  </p>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </motion.div>
  );
}
