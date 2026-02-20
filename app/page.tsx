import { ArrowRight } from "lucide-react"

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground">
      {/* Header */}
      <header className="flex items-center justify-between px-6 py-5 md:px-12">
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
        <nav className="hidden md:flex items-center gap-8 text-sm text-muted-foreground">
          <a href="#" className="hover:text-foreground transition-colors">
            Products
          </a>
          <a href="#" className="hover:text-foreground transition-colors">
            Documentation
          </a>
          <a href="#" className="hover:text-foreground transition-colors">
            Support
          </a>
        </nav>
      </header>

      {/* Main */}
      <main className="flex-1 flex items-center justify-center px-6 md:px-12">
        <div className="max-w-xl w-full text-center">
          <h1 className="text-balance text-4xl font-semibold tracking-tight md:text-5xl text-foreground leading-tight">
            Element Cloud Services
          </h1>
          <p className="mx-auto mt-4 max-w-md text-base leading-relaxed text-muted-foreground md:text-lg">
            {"Visit any path (e.g. "}
            <a href="/atlas" className="underline underline-offset-4 text-foreground hover:text-accent transition-colors font-medium">/atlas</a>
            {", "}
            <a href="/nebula" className="underline underline-offset-4 text-foreground hover:text-accent transition-colors font-medium">/nebula</a>
            {", "}
            <a href="/quantum-sync" className="underline underline-offset-4 text-foreground hover:text-accent transition-colors font-medium">/quantum-sync</a>
            {") to view its sunset notice."}
          </p>

          <div className="mt-8">
            <a
              href="/atlas"
              className="inline-flex items-center gap-2 rounded-lg bg-primary px-6 py-2.5 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
            >
              {"View Example"}
              <ArrowRight className="h-4 w-4" />
            </a>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="flex flex-col items-center gap-2 border-t border-border px-6 py-6 text-xs text-muted-foreground md:flex-row md:justify-between md:px-12">
        <span>{"© 2026 Element Cloud Services. All rights reserved."}</span>
        <div className="flex items-center gap-4">
          <a href="#" className="hover:text-foreground transition-colors">
            {"Privacy Policy"}
          </a>
          <a href="#" className="hover:text-foreground transition-colors">
            {"Terms of Service"}
          </a>
          <a href="#" className="hover:text-foreground transition-colors">
            {"Status"}
          </a>
        </div>
      </footer>
    </div>
  )
}
