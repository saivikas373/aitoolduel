import Link from "next/link";

const navLinks = [
  { href: "/compare", label: "All Comparisons" },
  { href: "/news", label: "AI News" },
  { href: "/tools", label: "Tools Directory" },
  { href: "/tools/ai-detector", label: "AI Detector" },
  { href: "/tools/prompt-generator", label: "Prompt Generator" },
  { href: "/best-ai-tools", label: "Best AI Tools" },
  { href: "/about", label: "About" },
];

export default function Header() {
  return (
    <header className="bg-void text-white sticky top-0 z-50 border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 gap-4">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 shrink-0">
            <span className="text-primary-on-dark font-bold text-xl">⚔</span>
            <span className="font-bold text-lg tracking-tight">
              AI Tool <span className="text-primary-on-dark">Duel</span>
            </span>
          </Link>

          {/* Desktop nav — scrollable if needed */}
          <nav className="hidden lg:flex items-center gap-0.5 overflow-x-auto flex-1 justify-center">
            {navLinks.map((c) => (
              <Link
                key={c.href}
                href={c.href}
                className="text-white/70 hover:text-primary-on-dark hover:bg-white/5 text-xs font-semibold px-2.5 py-2 rounded-md transition-colors whitespace-nowrap"
              >
                {c.label}
              </Link>
            ))}
          </nav>

          {/* Mobile: show key links */}
          <div className="flex lg:hidden items-center gap-3">
            <Link href="/compare" className="text-white/70 hover:text-primary-on-dark text-sm font-semibold transition-colors">
              Compare
            </Link>
            <Link href="/tools" className="text-white/70 hover:text-primary-on-dark text-sm font-semibold transition-colors">
              Tools
            </Link>
            <Link href="/best-ai-tools" className="text-primary-on-dark hover:text-white text-sm font-semibold transition-colors">
              Best Tools
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}
