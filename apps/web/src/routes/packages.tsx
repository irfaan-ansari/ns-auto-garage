import { createFileRoute } from "@tanstack/react-router";
import { Garage } from "../garage";
export const Route = createFileRoute("/packages")({
  head: () => ({ meta: [{ title: "Packages | NS Auto Garage" }] }),
  component: () => <Garage page="packages" />,
});
