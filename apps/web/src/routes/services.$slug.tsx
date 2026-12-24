import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { services } from "../services";
import { Garage } from "../garage";
export const Route = createFileRoute("/services/$slug")({
  loader: ({ params }) => {
    const item = services.find((s) => s.slug === params.slug);
    if (!item) throw notFound();
    return item;
  },
  head: ({ loaderData }) => ({
    meta: [
      { title: loaderData?.title + " | NS Auto Garage" },
      { name: "description", content: loaderData?.desc },
    ],
  }),
  notFoundComponent: () => (
    <main className="grid gap-5 p-12">
      <h2 className="text-3xl font-semibold">Service not found</h2>
      <Link className="text-primary underline" to="/services">
        Browse services
      </Link>
    </main>
  ),
  component: Detail,
});
function Detail() {
  const detail = Route.useLoaderData();
  return <Garage key={detail.slug} detail={detail} />;
}
