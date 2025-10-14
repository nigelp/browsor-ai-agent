// In your custom /api/metrics.js (App Router)
import { NextResponse } from 'next/server'
import { Registry, collectDefaultMetrics } from 'prom-client'

export const runtime = 'nodejs'

const registry = new Registry()
collectDefaultMetrics({ register: registry })

export async function GET(req: Request) {
  return new NextResponse(await registry.metrics(), {
    headers: { 'Content-Type': registry.contentType }
  })
}
