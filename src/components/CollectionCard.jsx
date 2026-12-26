import { useDispatch } from 'react-redux'
import { removeCollection, removeToast } from '../redux/features/collectionSlice'

const CollectionCard = ({ item }) => {
  const dispatch = useDispatch()

  const removeFromCollection = (item) => {
    dispatch(removeCollection(item.id))
    dispatch(removeToast())
  }

  const isPhoto = item.type == 'photo' || item.type == 'photos'
  const isVideo = item.type == 'video' || item.type == 'videos'
  const isGif = item.type == 'gif'
  const typeLabel = isGif ? 'GIF' : isVideo ? 'Video' : 'Photo'
  const label = item.title || typeLabel

  return (
    <article className="group relative h-80 w-full overflow-hidden rounded-2xl border border-white/[0.08] bg-[#14141d] shadow-[0_12px_32px_-14px_rgba(0,0,0,0.75)] transition-all duration-300 hover:-translate-y-0.5 hover:border-purple-400/40 hover:shadow-[0_20px_44px_-14px_rgba(124,58,237,0.3)] sm:h-[340px]">
      <a
        target="_blank"
        rel="noopener noreferrer"
        className="block h-full w-full"
        href={item.url}
      >
        {isPhoto ? (
          <img
            className="h-full w-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.05]"
            src={item.src}
            alt={label}
            loading="lazy"
            decoding="async"
          />
        ) : (
          ''
        )}
        {isVideo ? (
          <video
            className="h-full w-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.05]"
            autoPlay
            loop
            muted
            playsInline
            src={item.src}
          />
        ) : (
          ''
        )}
        {isGif ? (
          <img
            className="h-full w-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.05]"
            src={item.src}
            alt={label}
            loading="lazy"
            decoding="async"
          />
        ) : (
          ''
        )}
      </a>

      {/* Top Left Media Type Pill */}
      <span className="pointer-events-none absolute left-3 top-3 z-10 inline-flex items-center rounded-full border border-white/15 bg-black/50 px-2.5 py-1 text-[11px] font-medium uppercase tracking-wider text-zinc-100 backdrop-blur-md">
        {typeLabel}
      </span>

      {/* Top Right Remove Button */}
      <button
        type="button"
        onClick={(e) => {
          e.preventDefault()
          e.stopPropagation()
          removeFromCollection(item)
        }}
        className="absolute right-3 top-3 z-20 inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-white/15 bg-[#12121a]/80 px-3 py-1.5 text-xs font-semibold text-zinc-100 shadow-lg backdrop-blur-md transition-all duration-200 hover:scale-105 hover:border-red-400/50 hover:bg-red-600/90 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-400/70 active:scale-95"
      >
        <svg
          className="h-3.5 w-3.5"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.1"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M3 6h18" />
          <path d="M8 6V4a1 1 0 0 1 1-1h6a1 1 0 0 1 1 1v2" />
          <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6" />
        </svg>
        <span>Remove</span>
      </button>

      {/* Bottom Gradient Caption */}
      <div className="card-scrim pointer-events-none absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 px-4 pb-4 pt-14">
        <h2 className="line-clamp-2 text-sm font-semibold capitalize leading-snug text-white sm:text-base">
          {label}
        </h2>
        <span className="mb-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-white/10 text-zinc-100 backdrop-blur-sm transition-colors group-hover:bg-purple-500/35">
          <svg
            className="h-3.5 w-3.5"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.1"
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

export default CollectionCard
