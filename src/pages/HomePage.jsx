import React from 'react'
import SearchBar from '../components/SearchBar'
import Tab from '../components/Tab'
import { useSelector } from 'react-redux'
import ResultGrid from '../components/ResultGrid'

const HomePage = () => {
  const { query } = useSelector((store) => store.search)

  return (
    <div className="relative w-full">
      {query === '' ? (
        <section className="relative flex min-h-[calc(100vh-68px)] flex-col items-center justify-center overflow-hidden px-4 py-14 sm:px-6 sm:py-20 lg:px-10">
          {/* Decorative ambient background */}
          <div className="hero-grid-pattern pointer-events-none absolute inset-0" aria-hidden="true" />
          <div
            className="pointer-events-none absolute left-1/2 top-1/3 h-[420px] w-[720px] max-w-[95vw] -translate-x-1/2 -translate-y-1/2 rounded-full bg-purple-600/[0.13] blur-[110px]"
            aria-hidden="true"
          />

          <div className="animate-fade-up relative z-10 flex w-full max-w-4xl flex-col items-center text-center">
            <span className="mb-6 inline-flex items-center gap-2 rounded-full border border-purple-400/25 bg-purple-500/10 px-4 py-1.5 text-xs font-medium tracking-wide text-purple-200 backdrop-blur-md sm:text-sm">
              <span className="h-1.5 w-1.5 rounded-full bg-purple-400 shadow-[0_0_8px_rgba(192,132,252,0.9)]" />
              Photos, Videos &amp; GIFs in one place
            </span>

            <h1 className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl md:text-6xl lg:text-[64px] lg:leading-[1.08]">
              Discover{' '}
              <span className="bg-gradient-to-r from-violet-300 via-purple-400 to-fuchsia-300 bg-clip-text text-transparent">
                stunning media
              </span>
              <br className="hidden sm:inline" /> effortlessly
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-zinc-400 sm:mt-6 sm:text-lg">
              Explore high-resolution photography, cinematic clips, and expressive
              GIFs, then save your favorites straight to your personal collection.
            </p>

            <div className="mt-9 w-full sm:mt-10">
              <SearchBar />
            </div>

            <div className="mt-6">
              <Tab />
            </div>

            <div className="mt-12 flex flex-col items-center gap-2 text-xs font-medium uppercase tracking-[0.14em] text-zinc-500 sm:flex-row sm:gap-5">
              <span>Powered by</span>
              <div className="flex items-center gap-4 text-zinc-400">
                <span>Unsplash</span>
                <span className="h-1 w-1 rounded-full bg-zinc-700" aria-hidden="true" />
                <span>Pixabay</span>
                <span className="h-1 w-1 rounded-full bg-zinc-700" aria-hidden="true" />
                <span>GIPHY</span>
              </div>
            </div>
          </div>
        </section>
      ) : (
        <div className="mx-auto w-full max-w-[1440px] px-4 pb-16 pt-6 sm:px-6 sm:pt-8 lg:px-10">
          {/* Compact Search Header */}
          <div className="animate-fade-in mb-6 flex flex-col gap-5 border-b border-white/[0.07] pb-6">
            <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
              <div className="w-full lg:max-w-xl">
                <SearchBar compact />
              </div>
              <Tab compact />
            </div>

            <div className="flex flex-wrap items-baseline gap-2">
              <h2 className="text-xl font-semibold tracking-tight text-white sm:text-2xl">
                Results for{' '}
                <span className="bg-gradient-to-r from-violet-300 to-purple-400 bg-clip-text text-transparent">
                  &ldquo;{query}&rdquo;
                </span>
              </h2>
            </div>
          </div>

          <ResultGrid />
        </div>
      )}
    </div>
  )
}

export default HomePage
