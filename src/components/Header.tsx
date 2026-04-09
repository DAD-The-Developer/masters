"use client";

import Link from "next/link";
import { useState } from "react";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="bg-augusta-green text-white relative">
      <div className="border-b-4 border-augusta-gold">
        <div className="max-w-5xl mx-auto px-4 py-6 sm:py-8">
          <div className="flex items-center justify-between">
            <Link href="/" className="block">
              <h1 className="font-serif text-2xl sm:text-4xl font-bold tracking-tight">
                The Masters
              </h1>
              <p className="text-augusta-gold font-serif text-sm sm:text-lg mt-1">
                2025 Tournament Predictions
              </p>
            </Link>
            {/* Mobile menu button */}
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="sm:hidden p-2 rounded-lg hover:bg-augusta-dark transition-colors"
              aria-label="Toggle menu"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                {menuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
            {/* Desktop nav */}
            <nav className="hidden sm:flex items-center gap-1">
              <NavLink href="/">Claude&apos;s Picks</NavLink>
              <NavLink href="/submit">Make Your Picks</NavLink>
              <NavLink href="/predictions">Community</NavLink>
            </nav>
          </div>
        </div>
      </div>
      {/* Mobile nav dropdown */}
      {menuOpen && (
        <nav className="sm:hidden bg-augusta-dark border-b-4 border-augusta-gold px-4 py-3 flex flex-col gap-2">
          <MobileNavLink href="/" onClick={() => setMenuOpen(false)}>Claude&apos;s Picks</MobileNavLink>
          <MobileNavLink href="/submit" onClick={() => setMenuOpen(false)}>Make Your Picks</MobileNavLink>
          <MobileNavLink href="/predictions" onClick={() => setMenuOpen(false)}>Community</MobileNavLink>
        </nav>
      )}
      <div className="max-w-5xl mx-auto px-4 py-2 text-center">
        <p className="text-xs sm:text-sm text-white/70">
          Augusta National Golf Club &middot; April 10-13, 2025
        </p>
      </div>
    </header>
  );
}

function NavLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link
      href={href}
      className="px-4 py-2 text-sm font-medium rounded-lg hover:bg-augusta-dark transition-colors text-white/90 hover:text-white"
    >
      {children}
    </Link>
  );
}

function MobileNavLink({ href, children, onClick }: { href: string; children: React.ReactNode; onClick: () => void }) {
  return (
    <Link
      href={href}
      onClick={onClick}
      className="px-4 py-3 text-sm font-medium rounded-lg hover:bg-augusta-green transition-colors text-white/90 hover:text-white"
    >
      {children}
    </Link>
  );
}
