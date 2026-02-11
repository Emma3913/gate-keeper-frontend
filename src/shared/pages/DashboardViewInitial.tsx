import React from 'react'
import { StatsCard } from '../components/dashboard/StatsCard'
import { Button } from '../components/ui/button'
import { Activity, Key, Plus, Shield, Users } from 'lucide-react'
import { RoleCard } from '../components/dashboard/RoleCard'
import { PermissionsTable } from '../components/dashboard/PermissionsTable'
import { RecentActivity } from '../components/dashboard/RecentActivity'

const DashboardViewInitial = () => {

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
        <>
            {/* Background glow effect */}
            <div className="fixed top-0 left-1/3 w-96 h-96 bg-primary/5 rounded-full blur-3xl pointer-events-none" />
            <div className="fixed bottom-0 right-1/4 w-96 h-96 bg-accent/5 rounded-full blur-3xl pointer-events-none" />

            <div className="relative max-w-7xl mx-auto space-y-8">
                {/* Stats Grid */}
                <section>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                        <StatsCard
                            title="Total Usuarios"
                            value="68"
                            description="Usuarios activos en el sistema"
                            icon={Users}
                            trend={{ value: 12, isPositive: true }}
                            variant="primary"
                            delay={0}
                        />
                        <StatsCard
                            title="Roles Activos"
                            value="4"
                            description="Roles configurados"
                            icon={Shield}
                            variant="default"
                            delay={0.1}
                        />
                        <StatsCard
                            title="Permisos"
                            value="24"
                            description="Permisos definidos"
                            icon={Key}
                            variant="default"
                            delay={0.2}
                        />
                        <StatsCard
                            title="Actividad Hoy"
                            value="156"
                            description="Acciones registradas"
                            icon={Activity}
                            trend={{ value: 8, isPositive: true }}
                            variant="accent"
                            delay={0.3}
                        />
                    </div>
                </section>

                {/* Roles Section */}
                <section>
                    <div className="flex items-center justify-between mb-4">
                        <div>
                            <h2 className="text-lg font-semibold text-foreground">Roles del Sistema</h2>
                            <p className="text-sm text-muted-foreground">
                                Gestiona los roles y sus permisos asociados
                            </p>
                        </div>
                        <Button className="gap-2 bg-gradient-to-r from-primary to-accent hover:opacity-90 text-primary-foreground">
                            <Plus className="w-4 h-4" />
                            Nuevo Rol
                        </Button>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                        {roles.map((role, index) => (
                            <RoleCard key={role.name} {...role} delay={0.1 * index} />
                        ))}
                    </div>
                </section>

                {/* Permissions & Activity Grid */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    <div className="lg:col-span-2">
                        <PermissionsTable />
                    </div>
                    <div>
                        <RecentActivity />
                    </div>
                </div>
            </div>
        </>
    )
}

export default DashboardViewInitial