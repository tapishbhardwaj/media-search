import React from 'react'
import { useDispatch } from 'react-redux'
import { addCollection, addedToast } from '../redux/features/collectionSlice'

const ResultCard = ({ item }) => {
  const dispatch = useDispatch()

  const addToCollection = (item) => {
    dispatch(addCollection(item))
    dispatch(addedToast())
  }

  const label =
    item.title ||
    (item.type === 'videos' ? 'Video' : item.type === 'gif' ? 'GIF' : 'Photo')

  if (item.type == 'videos') {
    return (
      <article className="group flex flex-col overflow-hidden rounded-2xl border border-white/[0.08] bg-[#14141d] shadow-[0_10px_28px_-14px_rgba(0,0,0,0.75)] transition-all duration-300 hover:-translate-y-0.5 hover:border-purple-400/40 hover:shadow-[0_18px_40px_-14px_rgba(124,58,237,0.3)]">
        <div className="relative aspect-video w-full overflow-hidden bg-black">
          <span className="pointer-events-none absolute left-3 top-3 z-10 inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-black/55 px-2.5 py-1 text-[11px] font-medium tracking-wide text-zinc-100 backdrop-blur-md">
            <span className="h-1.5 w-1.5 rounded-full bg-purple-400" />
            Video
          </span>
          <video
            className="h-full w-full object-cover object-center"
            src={item.src}
            poster={item.thumbnail}
            controls
            playsInline
            preload="metadata"
          />
        </div>

        <div className="flex items-center justify-between gap-3 px-4 py-3.5">
          <a
            target="_blank"
            rel="noopener noreferrer"
            href={item.url}
            className="min-w-0 flex-1 truncate text-sm font-medium capitalize text-zinc-200 transition-colors hover:text-purple-300"
            title={label}
          >
            {label}
          </a>
          <a
            target="_blank"
            rel="noopener noreferrer"
            href={item.url}
            aria-label={`Open ${label} in new tab`}
            className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-white/[0.08] bg-white/[0.04] text-zinc-300 transition-all hover:border-purple-400/40 hover:bg-purple-500/20 hover:text-purple-200"
          >
            <svg
              className="h-3.5 w-3.5"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M15 3h6v6" />
              <path d="M10 14 21 3" />
              <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
            </svg>
          </a>
        </div>
      </article>
    )
  }

  return (
    <article className="group relative overflow-hidden rounded-2xl border border-white/[0.08] bg-[#14141d] shadow-[0_10px_28px_-14px_rgba(0,0,0,0.75)] transition-all duration-300 hover:-translate-y-0.5 hover:border-purple-400/45 hover:shadow-[0_20px_44px_-14px_rgba(124,58,237,0.34)]">
      <a
        target="_blank"
        rel="noopener noreferrer"
        className="block w-full overflow-hidden"
        href={item.url}
      >
        {item.type == 'photos' && (
          <img
            className="block h-auto min-h-[190px] w-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.04]"
            src={item.src}
            alt={label}
            loading="lazy"
            decoding="async"
          />
        )}
        {item.type == 'gif' ? (
          <img
            className="block h-auto min-h-[170px] w-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.04]"
            src={item.src}
            alt={label}
            loading="lazy"
            decoding="async"
          />
        ) : (
          ''
        )}
      </a>

      {/* Top Left Type Pill */}
      <span className="pointer-events-none absolute left-3 top-3 z-10 inline-flex items-center rounded-full border border-white/15 bg-black/50 px-2.5 py-1 text-[11px] font-medium uppercase tracking-wider text-zinc-100 backdrop-blur-md">
        {item.type === 'gif' ? 'GIF' : 'Photo'}
      </span>

      {/* Top Right Save Button — always accessible on touch & desktop */}
      {(item.type === 'photos' || item.type === 'gif') && (
        <button
          type="button"
          onClick={(e) => {
            e.preventDefault()
            e.stopPropagation()
            addToCollection(item)
          }}
          className="absolute right-3 top-3 z-20 inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-purple-300/30 bg-purple-600/85 px-3 py-1.5 text-xs font-semibold text-white shadow-[0_6px_18px_-4px_rgba(124,58,237,0.75)] backdrop-blur-md transition-all duration-200 hover:scale-105 hover:bg-purple-500 hover:shadow-[0_8px_24px_-4px_rgba(139,92,246,0.95)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-300 active:scale-95"
        >
          <svg
            className="h-3.5 w-3.5"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z" />
          </svg>
          <span>Save</span>
        </button>
      )}

      {/* Bottom Gradient Caption */}
      <div className="card-scrim pointer-events-none absolute inset-x-0 bottom-0 flex items-end justify-between gap-2 px-4 pb-3.5 pt-12 opacity-95 transition-opacity duration-300 sm:opacity-0 sm:group-hover:opacity-100 sm:group-focus-within:opacity-100">
        <p className="line-clamp-2 text-left text-xs font-medium capitalize leading-snug text-zinc-100 sm:text-sm">
          {label}
        </p>
        <span className="mb-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-white/10 text-zinc-200 backdrop-blur-sm">
          <svg
            className="h-3 w-3"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M15 3h6v6" />
            <path d="M10 14 21 3" />
          </svg>
        </span>
      </div>
    </article>
  )
}

export default ResultCard
