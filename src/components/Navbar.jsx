import React, { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { useSelector } from 'react-redux'

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false)
  const collectionCount = useSelector((state) => state.collection.items.length)

  const navLinkClass = ({ isActive }) =>
    `group relative inline-flex items-center gap-2 rounded-xl px-4 py-2 text-sm font-medium transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-400/70 active:scale-[0.97] ${
      isActive
        ? 'bg-purple-500/15 text-purple-200 border border-purple-400/30 shadow-[0_0_24px_-8px_rgba(139,92,246,0.55)]'
        : 'text-zinc-300 border border-transparent hover:text-white hover:bg-white/[0.06]'
    }`

  const mobileNavLinkClass = ({ isActive }) =>
    `flex items-center justify-between rounded-xl px-4 py-3 text-sm font-medium transition-all duration-200 ${
      isActive
        ? 'bg-purple-500/15 text-purple-200 border border-purple-400/30'
        : 'text-zinc-300 border border-transparent hover:text-white hover:bg-white/[0.06]'
    }`

  return (
    <header className="sticky top-0 z-40 w-full border-b border-white/[0.07] bg-[#0a0a10]/80 backdrop-blur-xl supports-[backdrop-filter]:bg-[#0a0a10]/70">
      <div className="mx-auto flex h-[68px] max-w-[1440px] items-center justify-between px-4 sm:px-6 lg:px-10">
        {/* Brand Logo */}
        <Link
          to="/"
          onClick={() => setMenuOpen(false)}
          className="group inline-flex items-center gap-3 rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-400/70"
        >
          <span className="relative flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-violet-500 via-purple-600 to-indigo-600 shadow-[0_6px_20px_-6px_rgba(139,92,246,0.7)] ring-1 ring-white/20 transition-transform duration-300 group-hover:scale-105">
            <svg
              className="h-[18px] w-[18px] text-white"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <rect x="3" y="3" width="18" height="18" rx="4" />
              <circle cx="9" cy="9" r="1.75" />
              <path d="m21 15-4.35-4.35a1.5 1.5 0 0 0-2.12 0L6 19" />
            </svg>
          </span>
          <span className="font-[var(--font-display)] text-lg font-bold tracking-tight text-white">
            Media{' '}
            <span className="bg-gradient-to-r from-violet-300 via-purple-400 to-fuchsia-300 bg-clip-text text-transparent">
              Search
            </span>
          </span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden items-center gap-2 sm:flex" aria-label="Main navigation">
          <NavLink to="/" end className={navLinkClass}>
            <svg
              className="h-4 w-4 opacity-85"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <circle cx="11" cy="11" r="7" />
              <path d="m20 20-3.5-3.5" />
            </svg>
            <span>Search</span>
          </NavLink>

          <NavLink to="/collections" className={navLinkClass}>
            <svg
              className="h-4 w-4 opacity-85"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z" />
            </svg>
            <span>Collections</span>
            {collectionCount > 0 && (
              <span className="inline-flex min-w-[20px] items-center justify-center rounded-full bg-purple-500/25 px-1.5 py-0.5 text-[11px] font-semibold leading-none text-purple-200 ring-1 ring-purple-400/30">
                {collectionCount}
              </span>
            )}
          </NavLink>
        </nav>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-expanded={menuOpen}
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-xl border border-white/[0.08] bg-white/[0.04] text-zinc-200 transition-colors hover:bg-white/[0.09] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-400/70 sm:hidden"
        >
          {menuOpen ? (
            <svg
              className="h-5 w-5"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M18 6 6 18" />
              <path d="m6 6 12 12" />
            </svg>
          ) : (
            <svg
              className="h-5 w-5"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M4 7h16" />
              <path d="M4 12h16" />
              <path d="M4 17h16" />
            </svg>
          )}
        </button>
      </div>

      {/* Mobile Navigation Drawer */}
      <div
        className={`overflow-hidden border-t border-white/[0.06] bg-[#0c0c14]/95 backdrop-blur-xl transition-all duration-300 ease-out sm:hidden ${
          menuOpen ? 'max-h-48 opacity-100' : 'max-h-0 opacity-0 border-t-transparent pointer-events-none'
        }`}
      >
        <nav className="flex flex-col gap-1.5 px-4 py-3" aria-label="Mobile navigation">
          <NavLink
            to="/"
            end
            onClick={() => setMenuOpen(false)}
            className={mobileNavLinkClass}
          >
            <span className="inline-flex items-center gap-2.5">
              <svg
                className="h-4 w-4 opacity-85"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <circle cx="11" cy="11" r="7" />
                <path d="m20 20-3.5-3.5" />
              </svg>
              Search
            </span>
          </NavLink>

          <NavLink
            to="/collections"
            onClick={() => setMenuOpen(false)}
            className={mobileNavLinkClass}
          >
            <span className="inline-flex items-center gap-2.5">
              <svg
                className="h-4 w-4 opacity-85"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z" />
              </svg>
              Collections
            </span>
            {collectionCount > 0 && (
              <span className="inline-flex min-w-[22px] items-center justify-center rounded-full bg-purple-500/25 px-2 py-0.5 text-xs font-semibold leading-none text-purple-200 ring-1 ring-purple-400/30">
                {collectionCount}
              </span>
            )}
          </NavLink>
        </nav>
      </div>
    </header>
  )
}

export default Navbar
