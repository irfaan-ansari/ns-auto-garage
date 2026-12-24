import { createFileRoute } from "@tanstack/react-router";
import { Garage } from "../garage";
export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About Us | NS Auto Garage" },
      {
        name: "description",
        content:
          "Meet NS Auto Garage and learn how we inspect your car, explain repair options and agree on costs before work begins.",
      },
    ],
  }),
  component: () => <Garage page="about" />,
});
