export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground">
      {/* Header */}
      <header className="flex items-center px-6 py-5 md:px-12">
        <div className="flex items-center gap-2.5">
          <div className="flex h-8 w-8 items-center justify-center rounded-md bg-primary">
            <span className="text-sm font-bold text-primary-foreground tracking-tight">
              {"EC"}
            </span>
          </div>
          <span className="text-sm font-semibold tracking-tight text-foreground">
            Element Cloud Services
          </span>
        </div>
      </header>

      {/* Main */}
      <main className="flex-1 flex items-center justify-center px-6 md:px-12">
        <div className="max-w-xl w-full text-center">
          <h1 className="text-balance text-4xl font-semibold tracking-tight md:text-5xl text-foreground leading-tight">
            Element Cloud Services
          </h1>
          <p className="mx-auto mt-4 max-w-md text-base leading-relaxed text-muted-foreground md:text-lg">
            {"Visit any product path to view its sunset notice."}
          </p>
        </div>
      </main>

      {/* Footer */}
      <footer className="flex items-center justify-center border-t border-border px-6 py-6 text-xs text-muted-foreground md:px-12">
        <span>{"© 2026 Element Cloud Services. All rights reserved."}</span>
      </footer>
    </div>
  )
}
