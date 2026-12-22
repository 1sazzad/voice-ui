import { useEffect, useState } from "react";
import { ArrowRight, Bot, Menu, ShieldCheck, X } from "lucide-react";

const LOGO_SRC = "/images/logo-dark.png";
const LOGO_MODE = "icon";
const LOGO_HEIGHT = 28;

const NAV_LINKS = ["Solutions", "Features", "Pricing", "Learn"];

const LINK_CLASS =
  "group relative rounded-full px-4 py-2 text-sm font-medium text-[#A1A1AA] transition-colors hover:text-white";

const MOBILE_LINK_CLASS =
  "rounded-xl px-3 py-2.5 text-sm font-medium text-[#A1A1AA] transition-colors hover:bg-white/[0.05] hover:text-white";

function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  /* =========================================================
     SCROLL
  ========================================================= */

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const closeMenus = () => {
    setOpen(false);
  };

  return (
    <header
      className={
        "fixed inset-x-0 top-0 z-[100] px-4 transition-all duration-300 sm:px-6 " +
        (scrolled ? "pt-3" : "pt-3 sm:pt-5")
      }
    >
      <div
        className={
          "mx-auto flex h-16 max-w-[1200px] items-center justify-between gap-4 rounded-2xl px-4 transition-all duration-300 sm:px-5 " +
          (scrolled
            ? "border border-white/10 bg-[#050505] shadow-[0_18px_50px_rgba(0,0,0,0.65)]"
            : "border border-white/[0.06] bg-[#050505]/80 backdrop-blur-md")
        }
      >
        {/* =================================================
            LOGO
        ================================================= */}

        <a
          href="/"
          aria-label="Fexa Agents home"
          onClick={closeMenus}
          className="flex shrink-0 items-center gap-2"
        >
          {LOGO_SRC ? (
            <img
              src={LOGO_SRC}
              alt="Fexa Agents"
              className="w-auto"
              style={{ height: LOGO_HEIGHT }}
              draggable="false"
            />
          ) : (
            <span className="grid h-8 w-8 place-items-center rounded-xl bg-[#D1F238] text-black">
              <Bot size={16} strokeWidth={2.5} />
            </span>
          )}

          {(!LOGO_SRC || LOGO_MODE === "full") && (
            <span className="text-lg font-extrabold tracking-tight text-white">
              Fexa Agents
            </span>
          )}
        </a>

        {/* =================================================
            DESKTOP NAV
        ================================================= */}

        <nav
          className="hidden items-center gap-1 md:flex"
          aria-label="Primary"
        >
          <a href="/ai-voice" className={LINK_CLASS}>
            AI Voice
            <span className="absolute inset-x-4 -bottom-0.5 h-px origin-left scale-x-0 bg-gradient-to-r from-[#D1F238] to-transparent transition-transform duration-300 group-hover:scale-x-100" />
          </a>

          {NAV_LINKS.map((link) => (
            <a key={link} href="#" className={LINK_CLASS}>
              {link}
              <span className="absolute inset-x-4 -bottom-0.5 h-px origin-left scale-x-0 bg-gradient-to-r from-[#D1F238] to-transparent transition-transform duration-300 group-hover:scale-x-100" />
            </a>
          ))}
        </nav>

        {/* =================================================
            RIGHT SIDE
        ================================================= */}

        <div className="hidden items-center gap-4 md:flex">
          <a
            href="/superadmin"
            className="hidden items-center gap-1.5 text-xs font-medium text-[#A1A1AA] transition-colors hover:text-white lg:inline-flex"
          >
            <ShieldCheck size={13} />
            Super Admin
          </a>

          <a
            href="#"
            className="text-sm font-medium text-[#A1A1AA] transition-colors hover:text-white"
          >
            Sign in
          </a>

          <a
            href="#"
            className="inline-flex items-center gap-1.5 rounded-full bg-[#D1F238] px-5 py-2.5 text-[13px] font-bold text-black shadow-[0_0_0_1px_rgba(209,242,56,0.25)] transition-all duration-300 hover:bg-[#E3FF5C] hover:shadow-[0_0_30px_rgba(209,242,56,0.4)] active:scale-95"
          >
            Book a Demo
            <ArrowRight size={14} />
          </a>
        </div>

        {/* =================================================
            MOBILE BUTTON
        ================================================= */}

        <button
          type="button"
          className="grid h-10 w-10 place-items-center rounded-xl border border-white/10 bg-white/[0.04] text-white transition-colors hover:bg-white/[0.08] md:hidden"
          onClick={() => setOpen((value) => !value)}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="mobile-menu"
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {/* =====================================================
          MOBILE MENU
      ===================================================== */}

      <div
        id="mobile-menu"
        className={
          "mx-auto mt-2 max-w-[1200px] overflow-hidden rounded-2xl border border-white/[0.08] bg-[#050505] shadow-[0_30px_80px_rgba(0,0,0,0.7)] transition-all duration-300 md:hidden " +
          (open
            ? "max-h-[calc(100vh-110px)] opacity-100"
            : "pointer-events-none max-h-0 border-transparent opacity-0")
        }
      >
        <div className="max-h-[calc(100vh-110px)] space-y-1 overflow-y-auto p-4">
          {/* AI Voice */}
          <a
            href="/ai-voice"
            onClick={closeMenus}
            className={MOBILE_LINK_CLASS}
          >
            AI Voice
          </a>

          {/* Links */}
          <div className="grid gap-1 border-t border-white/[0.06] pt-2">
            {NAV_LINKS.map((link) => (
              <a
                key={link}
                href="#"
                onClick={closeMenus}
                className={MOBILE_LINK_CLASS}
              >
                {link}
              </a>
            ))}
          </div>

          <div className="grid gap-2 border-t border-white/[0.06] pt-3">
            <a
              href="/superadmin"
              onClick={closeMenus}
              className="flex items-center gap-2 rounded-xl px-3 py-2.5 text-sm font-medium text-[#A1A1AA] transition-colors hover:bg-white/[0.05] hover:text-white"
            >
              <ShieldCheck size={15} />
              Super Admin
            </a>

            <a
              href="#"
              onClick={closeMenus}
              className={MOBILE_LINK_CLASS}
            >
              Sign in
            </a>
          </div>

          <a
            href="#"
            onClick={closeMenus}
            className="mt-2 flex w-full items-center justify-center gap-2 rounded-full bg-[#D1F238] px-5 py-3 text-sm font-bold text-black transition-colors hover:bg-[#E3FF5C]"
          >
            Book a Demo
            <ArrowRight size={15} />
          </a>
        </div>
      </div>
    </header>
  );
}

export default Navbar;
