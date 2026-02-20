import { CloudOff } from "lucide-react"

function formatServiceName(slug: string): string {
  return slug
    .split("-")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ")
}

function formatDeprecatedDate(dateStr?: string): string {
  if (!dateStr || dateStr.length !== 8) return "recently"
  const year = dateStr.slice(0, 4)
  const month = parseInt(dateStr.slice(4, 6), 10)
  const day = parseInt(dateStr.slice(6, 8), 10)
  const monthNames = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December",
  ]
  const monthName = monthNames[month - 1] || "Unknown"
  return `${monthName} ${day}, ${year}`
}

export function SunsetNotice({
  service,
  deprecatedDate,
}: {
  service: string
  deprecatedDate?: string
}) {
  const serviceName = formatServiceName(service)
  const formattedDate = formatDeprecatedDate(deprecatedDate)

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
            {"As of "}
            {formattedDate}
            {", "}
            <strong className="text-foreground">{serviceName}</strong>
            {" has been permanently discontinued by Element Cloud Services. We appreciate every user who has been a part of this journey with us."}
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
