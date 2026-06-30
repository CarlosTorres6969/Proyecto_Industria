import { Badge, Card } from "@/components/ui";
import { integrations, profiles } from "@/data/mocks/mock-data";
import { integrationStatusMeta } from "@/data/status-meta";
import { AppShell } from "@/layouts/app-shell";

export const SettingsView = () => (
  <AppShell
    activeHref="/settings"
    description="Integraciones disponibles, estado de conexión y preparación de Supabase Auth."
    eyebrow="Administración"
    title="Configuración"
  >
    <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
      {integrations.map((integration) => {
        const status = integrationStatusMeta[integration.status];
        return (
          <Card as="article" key={integration.id}>
            <div className="flex items-start justify-between gap-3">
              <div>
                <h2 className="text-xl font-bold">{integration.name}</h2>
                <p className="mt-1 text-sm text-muted">{integration.provider}</p>
              </div>
              <Badge variant={status.variant}>{status.label}</Badge>
            </div>
            <p className="mt-4 text-sm leading-6 text-muted">
              Preparada para conectar datos operativos con agentes y workflows.
            </p>
          </Card>
        );
      })}
    </div>

    <section className="mt-6 grid gap-4 lg:grid-cols-2">
      <Card>
        <h2 className="text-xl font-bold">Supabase Auth</h2>
        <p className="mt-3 leading-7 text-muted">
          La aplicación ya incluye estructura de perfiles y clientes Supabase.
          Cuando agregues credenciales en `.env`, puedes vincular usuarios reales
          con `profiles.auth_user_id`.
        </p>
      </Card>

      <Card>
        <h2 className="text-xl font-bold">Usuarios de ejemplo</h2>
        <div className="mt-4 grid gap-3">
          {profiles.map((profile) => (
            <div className="rounded-card border border-border p-3" key={profile.id}>
              <p className="font-semibold">{profile.fullName}</p>
              <p className="mt-1 text-sm text-muted">{profile.role}</p>
              <p className="mt-1 text-xs text-muted">{profile.email}</p>
            </div>
          ))}
        </div>
      </Card>
    </section>
  </AppShell>
);
