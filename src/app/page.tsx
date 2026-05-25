export default function Home() {
  return (
    <div className="flex min-h-full flex-col">
      <header className="border-b border-emerald-900/40 bg-slate-950/80 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-500/15 ring-1 ring-emerald-400/30">
              <span className="text-lg font-bold text-emerald-400">S</span>
            </div>
            <div>
              <p className="text-sm font-medium text-emerald-300">Sustentator</p>
              <h1 className="text-lg font-semibold tracking-tight">Métricas</h1>
            </div>
          </div>
          <span className="rounded-full bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-300 ring-1 ring-emerald-500/20">
            metricas.sustentator.com
          </span>
        </div>
      </header>

      <main className="mx-auto flex w-full max-w-6xl flex-1 flex-col justify-center px-6 py-16">
        <section className="max-w-3xl">
          <p className="mb-4 text-sm font-medium uppercase tracking-[0.2em] text-emerald-400">
            Plataforma en construcción
          </p>
          <h2 className="text-4xl font-semibold tracking-tight text-white sm:text-5xl">
            Métricas de sostenibilidad, centralizadas.
          </h2>
          <p className="mt-6 text-lg leading-8 text-slate-400">
            Sitio construido con Next.js, desplegado en Vercel y respaldado por
            PostgreSQL con Prisma. Aquí podrás consultar, analizar y reportar
            indicadores ambientales y de impacto.
          </p>
        </section>

        <section className="mt-16 grid gap-4 sm:grid-cols-3">
          {[
            {
              title: "Next.js",
              description: "Frontend y API en un solo proyecto, listo para Vercel.",
            },
            {
              title: "PostgreSQL",
              description: "Base de datos relacional escalable para tus métricas.",
            },
            {
              title: "Prisma",
              description: "ORM tipado para consultas seguras y migraciones.",
            },
          ].map((item) => (
            <article
              key={item.title}
              className="rounded-2xl border border-slate-800 bg-slate-900/60 p-6"
            >
              <h3 className="text-base font-semibold text-white">{item.title}</h3>
              <p className="mt-2 text-sm leading-6 text-slate-400">
                {item.description}
              </p>
            </article>
          ))}
        </section>
      </main>

      <footer className="border-t border-slate-800 px-6 py-8 text-center text-sm text-slate-500">
        © {new Date().getFullYear()} Sustentator — Métricas
      </footer>
    </div>
  );
}
