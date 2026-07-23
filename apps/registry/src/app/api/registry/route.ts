import { registryIndexResponse } from '@/lib/responses'

export async function GET(request: Request) {
  return registryIndexResponse(request)
}
