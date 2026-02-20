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
    description: `${serviceName} has been sunsetted by Element Cloud Services. Learn about data export, migration options, and support.`,
  }
}

export default async function ServiceSunsetPage({
  params,
}: {
  params: Promise<{ service: string }>
}) {
  const { service } = await params

  return <SunsetNotice service={service} />
}
