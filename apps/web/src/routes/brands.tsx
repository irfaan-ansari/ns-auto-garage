import { createFileRoute } from "@tanstack/react-router";
import { Garage } from "../garage";
export const Route = createFileRoute("/brands")({
  head: () => ({ meta: [{ title: "Brands | NS Auto Garage" }] }),
  component: () => <Garage page="brands" />,
});
