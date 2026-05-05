import { createFileRoute } from "@tanstack/react-router"

export const Route = createFileRoute("/_portifolio/websites/")({
  component: RouteComponent,
})

function RouteComponent() {
  return <div>Hello "/_portifolio/websites/"!</div>
}
