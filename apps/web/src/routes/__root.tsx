import {
  HeadContent,
  Scripts,
  createRootRoute,
  Outlet,
  useRouterState,
} from "@tanstack/react-router";
import "@fontsource/anton/latin-400.css";
import "@fontsource/barlow-condensed/latin-700.css";
import "@fontsource-variable/manrope/index.css";
import "@workspace/ui/styles/globals.css";

function PageLoader() {
  const path = useRouterState({
    select: (state) => (state.resolvedLocation ?? state.location).pathname,
  });
  const pending = useRouterState({
    select: (state) =>
      state.isLoading &&
      state.location.pathname !== state.resolvedLocation?.pathname,
  });

  return (
    <div
      key={path}
      role="status"
      data-pending={pending}
      className="page-loader fixed inset-0 z-[60] grid place-items-center bg-[#131416] text-white"
    >
      <div className="grid justify-items-center gap-3">
        <img src="/ns-loader.svg" alt="" width="112" height="59" />
        <span className="font-display text-xl uppercase tracking-[.12em]">
          Auto Garage
        </span>
        <div className="mt-3 h-1 w-44 -skew-x-[22deg] overflow-hidden bg-white/15">
          <div className="loader-track h-full bg-primary" />
        </div>
        <span className="sr-only">Loading page</span>
      </div>
    </div>
  );
}

export const Route = createRootRoute({
  head: () => ({
    links: [{ rel: "icon", type: "image/svg+xml", href: "/favicon.svg" }],
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "NS Auto Garage | Car Repair & Maintenance" },
    ],
  }),
  component: () => (
    <html lang="en" className="motion-safe:scroll-smooth">
      <head>
        <HeadContent />
        <meta
          name="google-site-verification"
          content="AW2S-XIz3EHB2aEc_goVb8pfQWlfgrkyNPHxXoOayIY"
        />
      </head>
      <body className="bg-background font-sans text-foreground antialiased **:border-border **:outline-ring/50">
        <PageLoader />
        <Outlet />
        <Scripts />
      </body>
    </html>
  ),
});
