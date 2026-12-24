import { createFileRoute } from "@tanstack/react-router";
import { Garage } from "../garage";
export const Route = createFileRoute("/services/")({
  head: () => ({ meta: [{ title: "Services | NS Auto Garage" }] }),
  component: () => <Garage page="services" />,
});
