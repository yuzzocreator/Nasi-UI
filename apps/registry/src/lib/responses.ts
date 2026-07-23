import { REGISTRY_SCHEMA } from '@/lib/types'
import { getRegistryItem, getRegistryIndex } from '@/lib/registry-data'

export function jsonResponse(data: unknown, status = 200) {
  return Response.json(data, {
    status,
    headers: {
      'Cache-Control': 'public, s-maxage=3600, stale-while-revalidate=86400',
    },
  })
}

export function registryItemResponse(name: string) {
  const item = getRegistryItem(name)
  if (!item) {
    return jsonResponse({ error: `Registry item "${name}" not found` }, 404)
  }
  return jsonResponse({ $schema: REGISTRY_SCHEMA, ...item })
}

export function registryIndexResponse(request: Request) {
  const url = new URL(request.url)
  const baseUrl = `${url.protocol}//${url.host}`
  return jsonResponse({ $schema: REGISTRY_SCHEMA, ...getRegistryIndex(baseUrl) })
}
