import { ThemeToggle } from "@/components/common/theme-toggle";
import { ButtonLink, Card } from "@/components/ui";
import {
  agents,
  departments,
  landingBenefits,
  landingModules,
  workflows,
} from "@/data/mocks/mock-data";

export const HomeView = () => {
  return (
    <main className="bg-background text-foreground">
      <section className="relative isolate flex min-h-[86svh] items-end overflow-hidden px-4 py-10 sm:px-6 lg:px-8">
        <video
          aria-hidden
          autoPlay
          className="absolute inset-0 -z-20 h-full w-full object-cover"
          loop
          muted
          playsInline
          poster="/assets/hero/purple-desert.jpg"
        >
          <source src="/assets/hero/purple-desert.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 -z-10 bg-hero-scrim" />
        <div className="mx-auto flex w-full max-w-7xl flex-col gap-8 text-on-media">
          <nav
            aria-label="Navegación inicial"
            className="absolute left-4 right-4 top-4 mx-auto flex max-w-7xl items-center justify-between sm:left-6 sm:right-6 lg:left-8 lg:right-8"
          >
            <span className="text-sm font-semibold">Nexo IA Empresarial</span>
            <div className="flex items-center gap-2">
              <ThemeToggle tone="hero" />
              <ButtonLink href="/dashboard" variant="mediaSolid">
                Entrar
              </ButtonLink>
            </div>
          </nav>
          <div className="max-w-4xl pt-24">
            <p className="text-sm font-semibold uppercase text-on-media/80">
              Sistema operativo empresarial
            </p>
            <h1 className="mt-4 text-5xl font-bold leading-tight sm:text-6xl lg:text-7xl">
              Nexo IA Empresarial
            </h1>
            <p className="mt-5 max-w-2xl text-lg leading-8 text-on-media/85">
              Un sistema operativo empresarial impulsado por agentes de IA que
              colaboran entre departamentos para automatizar procesos de negocio.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <ButtonLink href="/dashboard">Ver dashboard</ButtonLink>
              <ButtonLink href="/agents" variant="media">
                Explorar agentes
              </ButtonLink>
            </div>
          </div>
          <div className="grid gap-3 sm:grid-cols-3">
            <div className="border-t border-on-media/35 pt-4">
              <p className="text-3xl font-bold">{agents.length}</p>
              <p className="text-sm text-on-media/75">agentes activos</p>
            </div>
            <div className="border-t border-on-media/35 pt-4">
              <p className="text-3xl font-bold">{departments.length}</p>
              <p className="text-sm text-on-media/75">departamentos conectados</p>
            </div>
            <div className="border-t border-on-media/35 pt-4">
              <p className="text-3xl font-bold">{workflows.length}</p>
              <p className="text-sm text-on-media/75">flujos empresariales</p>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-8 px-4 py-12 sm:px-6 lg:grid-cols-[0.9fr_1.1fr] lg:px-8">
        <div>
          <p className="text-sm font-semibold uppercase text-brand">Módulos</p>
          <h2 className="mt-3 text-3xl font-bold">
            Una consola para operar agentes
          </h2>
          <p className="mt-4 leading-7 text-muted">
            El dashboard centraliza actividad, clientes, oportunidades, tickets,
            finanzas, workflows e integraciones para que cada área trabaje con
            contexto compartido.
          </p>
        </div>
        <div className="grid gap-3 sm:grid-cols-2">
          {landingModules.map((module) => (
            <Card as="article" className="p-4" key={module}>
              <h3 className="text-base font-semibold">{module}</h3>
              <p className="mt-2 text-sm leading-6 text-muted">
                Diseñado para seguimiento ejecutivo, colaboración y control
                operativo.
              </p>
            </Card>
          ))}
        </div>
      </section>

      <section className="border-t border-border bg-surface-muted">
        <div className="mx-auto grid max-w-7xl gap-4 px-4 py-12 sm:px-6 lg:grid-cols-3 lg:px-8">
          {landingBenefits.map((benefit) => (
            <Card as="article" key={benefit}>
              <p className="text-sm font-semibold leading-6 text-muted-strong">
                {benefit}
              </p>
            </Card>
          ))}
        </div>
      </section>
    </main>
  );
};
