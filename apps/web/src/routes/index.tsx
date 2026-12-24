import { createFileRoute } from "@tanstack/react-router";
import { Garage } from "../garage";
export const Route = createFileRoute("/")({ component: () => <Garage /> });
