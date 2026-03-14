import { depMessage, depEvaluatedAt } from './dep'

const routeEvaluatedAt = Date.now()

export async function GET() {
  return Response.json({ depMessage, depEvaluatedAt, routeEvaluatedAt })
}
