import { useDispatch, useSelector } from 'react-redux'
import { Link } from 'react-router-dom'
import CollectionCard from '../components/CollectionCard'
import { clearCollection } from '../redux/features/collectionSlice'

const CollectionPage = () => {
  const collection = useSelector((state) => state.collection.items)

  const dispatch = useDispatch()

  const clearAll = () => {
    dispatch(clearCollection())
  }

  return (
    <div className="mx-auto w-full max-w-[1440px] px-4 pb-16 pt-8 sm:px-6 sm:pt-12 lg:px-10">
      {collection.length > 0 ? (
        <div className="animate-fade-in mb-8 flex flex-col gap-5 border-b border-white/[0.07] pb-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <div className="flex flex-wrap items-center gap-3">
              <h1 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
                Your Collection
              </h1>
              <span className="inline-flex items-center rounded-full border border-purple-400/25 bg-purple-500/15 px-3 py-1 text-xs font-semibold text-purple-200">
                {collection.length} {collection.length === 1 ? 'item' : 'items'}
              </span>
            </div>
            <p className="mt-2 text-sm text-zinc-400 sm:text-base">
              Saved media stored locally in your browser.
            </p>
          </div>

          <button
            type="button"
            onClick={() => {
              clearAll()
            }}
            className="inline-flex w-fit cursor-pointer items-center gap-2 rounded-xl border border-red-500/30 bg-red-500/10 px-5 py-2.5 text-sm font-medium text-red-300 transition-all duration-200 hover:border-red-400/50 hover:bg-red-500/20 hover:text-red-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-400/60 active:scale-[0.96]"
          >
            <svg
              className="h-4 w-4"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M3 6h18" />
              <path d="M8 6V4a1 1 0 0 1 1-1h6a1 1 0 0 1 1 1v2" />
              <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6" />
              <path d="M10 11v6" />
              <path d="M14 11v6" />
            </svg>
            <span>Clear Collection</span>
          </button>
        </div>
      ) : (
        <div className="animate-fade-up mx-auto my-12 flex max-w-lg flex-col items-center rounded-3xl border border-white/[0.08] bg-[#12121a]/80 px-6 py-16 text-center backdrop-blur-md sm:my-20 sm:px-10">
          <div className="relative mb-6 flex h-20 w-20 items-center justify-center rounded-2xl border border-purple-400/25 bg-purple-500/10 text-purple-300 shadow-[0_0_40px_-8px_rgba(139,92,246,0.45)]">
            <svg
              className="h-9 w-9"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.7"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z" />
            </svg>
          </div>
          <h1 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
            Collection is Empty
          </h1>
          <p className="mt-3 max-w-sm text-sm leading-relaxed text-zinc-400 sm:text-base">
            Save your favorite photos and GIFs while searching to build a personal
            collection you can revisit anytime.
          </p>
          <Link
            to="/"
            className="mt-8 inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 via-purple-600 to-indigo-600 px-6 py-3 text-sm font-semibold text-white shadow-[0_10px_28px_-8px_rgba(124,58,237,0.85)] ring-1 ring-white/15 transition-all duration-200 hover:brightness-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-300 active:scale-[0.96]"
          >
            <svg
              className="h-4 w-4"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <circle cx="11" cy="11" r="7" />
              <path d="m20 20-3.5-3.5" />
            </svg>
            <span>Explore Media</span>
          </Link>
        </div>
      )}

      {collection.length > 0 && (
        <div className="grid w-full grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 sm:gap-6">
          {collection.map((item, idx) => {
            return (
              <div
                key={item.id ?? idx}
                className="animate-fade-up min-w-0"
                style={{ animationDelay: `${Math.min(idx, 10) * 35}ms` }}
              >
                <CollectionCard item={item} />
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}

export default CollectionPage
