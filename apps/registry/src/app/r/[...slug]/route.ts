import { jsonResponse, registryIndexResponse, registryItemResponse } from '@/lib/responses'

interface RouteContext {
  params: Promise<{ slug: string[] }>
}

export async function GET(request: Request, context: RouteContext) {
  const { slug } = await context.params
  const path = slug.join('/')

  if (path === 'index.json') {
    return registryIndexResponse(request)
  }

  if (path.endsWith('.json')) {
    return registryItemResponse(path.slice(0, -5))
  }

  return jsonResponse({ error: `Registry path "/r/${path}" not found` }, 404)
}
