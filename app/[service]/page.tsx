import type { Metadata } from "next"
import { SunsetNotice } from "@/components/sunset-notice"

function formatServiceName(slug: string): string {
  return slug
    .split("-")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ")
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ service: string }>
}): Promise<Metadata> {
  const { service } = await params
  const serviceName = formatServiceName(service)

  return {
    title: `${serviceName} - Sunsetted | Element Cloud Services`,
    description: `${serviceName} has been sunsetted by Element Cloud Services.`,
  }
}

export default async function ServiceSunsetPage({
  params,
  searchParams,
}: {
  params: Promise<{ service: string }>
  searchParams: Promise<{ deprecatedDate?: string }>
}) {
  const { service } = await params
  const { deprecatedDate } = await searchParams

  return <SunsetNotice service={service} deprecatedDate={deprecatedDate} />
}
