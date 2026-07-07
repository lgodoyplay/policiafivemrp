export function AuthBackground() {
  return (
    <aside className="relative hidden min-h-screen overflow-hidden lg:block">
      <img
        alt="Centro de comando institucional"
        className="h-full w-full object-cover"
        loading="lazy"
        src="https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1600&q=80"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/45 to-black/25" />
      <div className="absolute inset-x-0 bottom-0 p-10 text-slate-100">
        <h2 className="text-2xl font-semibold">Sistema Inteligente Policial</h2>
        <p className="mt-2 max-w-md text-sm text-slate-200">
          Plataforma institucional com controles de acesso, rastreabilidade e seguranca para operacoes
          internas.
        </p>
      </div>
    </aside>
  )
}
