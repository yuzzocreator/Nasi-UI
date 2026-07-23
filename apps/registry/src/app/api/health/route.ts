export async function GET() {
  return Response.json(
    {
      status: 'ok',
      service: '@nasiui/registry',
      timestamp: new Date().toISOString(),
    },
    { status: 200 },
  )
}
