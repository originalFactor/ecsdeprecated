import { CloudOff, ArrowRight, HelpCircle, Archive } from "lucide-react"

function formatServiceName(slug: string): string {
  return slug
    .split("-")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ")
}

export function SunsetNotice({ service }: { service: string }) {
  const serviceName = formatServiceName(service)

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

      {/* Main Content */}
      <main className="flex-1 flex items-center justify-center px-6 md:px-12">
        <div className="max-w-2xl w-full text-center">
          {/* Sunset Icon */}
          <div className="mx-auto mb-8 flex h-16 w-16 items-center justify-center rounded-full bg-accent/20 border border-accent/30">
            <CloudOff className="h-7 w-7 text-accent" strokeWidth={1.5} />
          </div>

          {/* Service Name Badge */}
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-border bg-card px-4 py-1.5 text-xs font-mono tracking-wide text-muted-foreground">
            <span className="h-1.5 w-1.5 rounded-full bg-accent" />
            {"SUNSET NOTICE"}
          </div>

          {/* Title */}
          <h1 className="text-balance text-4xl font-semibold tracking-tight md:text-5xl lg:text-6xl text-foreground leading-tight">
            {serviceName}
            <br />
            <span className="text-muted-foreground">{"has been sunsetted"}</span>
          </h1>

          {/* Description */}
          <p className="mx-auto mt-6 max-w-lg text-base leading-relaxed text-muted-foreground md:text-lg">
            {"As of 2025 year 12 month, "}
            <strong className="text-foreground">{serviceName}</strong>
            {" has been permanently discontinued by Element Cloud Services. We appreciate every user who has been a part of this journey with us."}
          </p>

          {/* Divider */}
          <div className="mx-auto my-10 h-px w-24 bg-border" />

          {/* Info Cards */}
          <div className="grid gap-4 md:grid-cols-3 text-left">
            <div className="group rounded-xl border border-border bg-card p-5 transition-all hover:border-accent/40 hover:shadow-sm">
              <Archive
                className="mb-3 h-5 w-5 text-accent"
                strokeWidth={1.5}
              />
              <h3 className="text-sm font-semibold text-foreground">
                {"Data Export"}
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                {"Your data has been available for export before the service was shut down. If you haven't exported yet, please contact support."}
              </p>
            </div>

            <div className="group rounded-xl border border-border bg-card p-5 transition-all hover:border-accent/40 hover:shadow-sm">
              <ArrowRight
                className="mb-3 h-5 w-5 text-accent"
                strokeWidth={1.5}
              />
              <h3 className="text-sm font-semibold text-foreground">
                {"Migration Guide"}
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                {"We've prepared a comprehensive migration guide to help you transition to alternative solutions."}
              </p>
            </div>

            <div className="group rounded-xl border border-border bg-card p-5 transition-all hover:border-accent/40 hover:shadow-sm">
              <HelpCircle
                className="mb-3 h-5 w-5 text-accent"
                strokeWidth={1.5}
              />
              <h3 className="text-sm font-semibold text-foreground">
                {"Get Support"}
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                {"Our support team is still available to help with data-related inquiries until March 2026."}
              </p>
            </div>
          </div>

          {/* CTA */}
          <div className="mt-10 flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
            <a
              href="#"
              className="inline-flex items-center gap-2 rounded-lg bg-primary px-6 py-2.5 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
            >
              {"Contact Support"}
              <ArrowRight className="h-4 w-4" />
            </a>
            <a
              href="#"
              className="inline-flex items-center gap-2 rounded-lg border border-border bg-card px-6 py-2.5 text-sm font-medium text-foreground transition-colors hover:bg-secondary"
            >
              {"View Migration Guide"}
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
