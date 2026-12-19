import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  useRouterState,
  HeadContent,
  Scripts,
  type ErrorComponentProps,
} from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";

import appCss from "../styles.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-7xl font-bold text-foreground">404</h1>
        <h2 className="mt-4 text-xl font-semibold text-foreground">Page not found</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <div className="mt-6">
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Go home
          </Link>
        </div>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: ErrorComponentProps) {
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-xl font-semibold tracking-tight text-foreground">
          This page didn't load
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Something went wrong on our end. You can try refreshing or head back home.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Try again
          </button>
          <a
            href="/"
            className="inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent"
          >
            Go home
          </a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    // Replace these placeholders with the app's name and description when first building the app.
    // Each content route, / included, must still set its own head(). Never add og:image or
    // twitter:image here: every page without its own would inherit the root's preview image.
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { name: "theme-color", content: "#d6228f" },
      { name: "mobile-web-app-capable", content: "yes" },
      { name: "apple-mobile-web-app-capable", content: "yes" },
      { name: "apple-mobile-web-app-status-bar-style", content: "default" },
      { name: "apple-mobile-web-app-title", content: "رحلة مور 🚀" },
      { title: "رحلة مور وتطور التقنيات 🚀" },
      { name: "description", content: "مشروع بحثي عن قانون مور واستهلاك الطاقة في الخوادم" },
      { name: "author", content: "Lovable" },
      { property: "og:title", content: "رحلة مور وتطور التقنيات 🚀" },
      { property: "og:description", content: "مشروع بحثي عن قانون مور واستهلاك الطاقة في الخوادم" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:site", content: "@Lovable" },
    ],
    links: [
      {
        rel: "stylesheet",
        href: appCss,
      },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "stylesheet", href: "https://fonts.googleapis.com/css2?family=Cairo:wght@400;700;800&display=swap" },
      { rel: "icon", href: "/favicon.ico", type: "image/x-icon" },
      { rel: "manifest", href: "/manifest.webmanifest" },
      { rel: "apple-touch-icon", href: "/apple-touch-icon.png" },
      { rel: "mask-icon", href: "/favicon.ico", color: "#d6228f" },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="ar" dir="rtl">
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

const SITE_NAME = "رحلة مور وتطور التقنيات 🚀";

function BrandMark({ className = "h-9 w-9" }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 220" className={className} aria-hidden="true">
      <line x1="100" y1="30" x2="100" y2="12" stroke="#e8559a" strokeWidth="5" />
      <circle cx="100" cy="10" r="8" fill="#7fd6e6" />
      <rect x="45" y="28" width="110" height="88" rx="30" fill="#ec6aa8" />
      <rect x="58" y="42" width="84" height="60" rx="22" fill="#fff" />
      <circle cx="83" cy="70" r="12" fill="#3b2a4a" /><circle cx="117" cy="70" r="12" fill="#3b2a4a" />
      <circle cx="87" cy="66" r="4" fill="#fff" /><circle cx="121" cy="66" r="4" fill="#fff" />
      <ellipse cx="68" cy="88" rx="7" ry="4" fill="#f9b6d2" /><ellipse cx="132" cy="88" rx="7" ry="4" fill="#f9b6d2" />
      <path d="M92 88 Q100 95 108 88" stroke="#3b2a4a" strokeWidth="3" fill="none" strokeLinecap="round" />
    </svg>
  );
}

const links = [
  { to: "/", label: "١. قانون مور" },
  { to: "/challenges", label: "٢. التحديات" },
  { to: "/datacenters", label: "٣. مراكز البيانات" },
  { to: "/compare", label: "٤. المقارنة والاختبار" },
] as const;

function RootComponent() {
  const { queryClient } = Route.useRouteContext();
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const current = links.findIndex((l) => l.to === pathname);
  const next = current >= 0 && current < links.length - 1 ? links[current + 1] : null;

  return (
    <QueryClientProvider client={queryClient}>
      {/* Required: nested routes render here. Removing <Outlet /> breaks all child routes. */}
      <div className="min-h-screen bg-background pb-10">
        <nav className="sticky top-0 z-10 bg-background/90 p-3 backdrop-blur">
          <div className="mx-auto flex max-w-3xl flex-col gap-2">
            <Link to="/" className="flex items-center gap-2 self-start">
              <BrandMark />
              <span className="text-xl font-extrabold text-primary">{SITE_NAME}</span>
            </Link>
            <div className="flex gap-2 overflow-x-auto">
              {links.map((l) => (
                <Link key={l.to} to={l.to} activeOptions={{ exact: true }} className="shrink-0 rounded-full bg-card px-4 py-2 text-sm font-bold text-primary shadow-sm" activeProps={{ className: "bg-primary! text-primary-foreground!" }}>
                  {l.label}
                </Link>
              ))}
            </div>
          </div>
        </nav>
        <main className="mx-auto max-w-3xl px-4 pt-2">
          <Outlet />
        </main>
        <footer className="mx-auto max-w-3xl space-y-4 px-4 pt-8 text-center">
          {next && (
            <Link
              to={next.to}
              className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-base font-extrabold text-primary-foreground shadow-md transition-colors hover:bg-primary/90"
            >
              <span>التالي</span>
              <span>{next.label}</span>
              <span aria-hidden="true">←</span>
            </Link>
          )}
          <div className="flex justify-center">
            <div className="inline-flex items-center gap-2 rounded-full bg-card px-4 py-2 shadow-sm">
              <BrandMark className="h-6 w-6" />
              <span className="text-sm font-bold text-primary">{SITE_NAME}</span>
            </div>
          </div>
          <p className="text-base font-bold text-primary">مجموعة البشمهندسات</p>
        </footer>
      </div>
    </QueryClientProvider>
  );
}
