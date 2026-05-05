import { createFileRoute } from "@tanstack/react-router"

export const Route = createFileRoute("/_portifolio/projects/")({
  component: RouteComponent,
})

function RouteComponent() {
  return <div>Hello "/_portifolio/projects/"!</div>
}
