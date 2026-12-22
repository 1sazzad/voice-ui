import Navbar from "./components/navbar/Navbar";
import AIVoicePage from "./components/ai-voice/AIVoicePage";
import UseCaseDetail from "./components/ai-voice/components/UseCaseDetail";
import SuperAdmin from "./components/superadmin/SuperAdmin";

export default function App() {
  const path = window.location.pathname.replace(/\/+$/, "") || "/";

  // Super Admin panel
  if (path === "/superadmin") {
    return <SuperAdmin />;
  }

  // AI Voice homepage
  const isAIVoicePage =
    path === "/" || path === "/ai-voice";

  // Industry-specific use case pages
  const useCaseMatch = path.match(
    /^\/ai-voice\/use-cases\/([^/]+)$/
  );

  const useCaseSlug = useCaseMatch
    ? useCaseMatch[1]
    : null;

  return (
    <div className="min-h-screen bg-background font-sans text-white antialiased">
      <Navbar />

      {useCaseSlug ? (
        <UseCaseDetail slug={useCaseSlug} />
      ) : isAIVoicePage ? (
        <AIVoicePage />
      ) : (
        <main className="flex min-h-screen flex-col items-center justify-center bg-background px-6 text-center">
          <span className="mb-5 inline-flex items-center rounded-full border border-brand/25 bg-brand/[0.08] px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.22em] text-brand">
            Error 404
          </span>

          <h1 className="font-display text-7xl font-extrabold leading-none tracking-tight text-white sm:text-8xl">
            4<span className="text-brand">0</span>4
          </h1>

          <h2 className="mt-6 text-2xl font-bold text-white">
            Page Not Found
          </h2>

          <p className="mb-8 mt-3 max-w-md text-zinc-400">
            The page you are looking for does not exist or has been moved.
          </p>

          <a
            href="/"
            className="inline-flex items-center gap-2 rounded-full bg-brand px-6 py-3 text-sm font-bold text-black transition-all duration-300 hover:bg-brand-bright hover:shadow-[0_0_35px_rgba(0,235,158,0.35)] active:scale-95"
          >
            Back to Home
          </a>
        </main>
      )}
    </div>
  );
}
