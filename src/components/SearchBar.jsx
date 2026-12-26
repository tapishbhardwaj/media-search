import { useState } from 'react'
import { useDispatch } from 'react-redux'
import { setQuery } from '../redux/features/searchSlice'

const SearchBar = ({ compact = false }) => {
    const [text, setText] = useState('')

    const dispatch = useDispatch()

    const submitHandler = (e) => {
        e.preventDefault()
        dispatch(setQuery(text))
        setText('')
    }

    return (
        <div className={compact ? 'w-full' : 'mx-auto w-full max-w-2xl'}>
            <form
                onSubmit={(e) => {
                    submitHandler(e)
                }}
                className={`group relative flex w-full items-center gap-2 rounded-2xl border border-white/[0.11] bg-[#14141f]/90 backdrop-blur-xl transition-all duration-300 focus-within:border-purple-400/60 focus-within:bg-[#161623] focus-within:shadow-[0_0_0_4px_rgba(139,92,246,0.14),0_20px_50px_-16px_rgba(124,58,237,0.35)] hover:border-white/[0.18] ${
                    compact
                        ? 'p-1.5 shadow-[0_12px_32px_-12px_rgba(0,0,0,0.55)]'
                        : 'p-2 shadow-[0_24px_60px_-20px_rgba(0,0,0,0.75)]'
                }`}
            >
                <div className="pointer-events-none flex shrink-0 items-center pl-3 text-zinc-400 transition-colors duration-200 group-focus-within:text-purple-400 sm:pl-4">
                    <svg
                        className={compact ? 'h-[18px] w-[18px]' : 'h-5 w-5'}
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
                </div>

                <input
                    value={text}
                    onChange={(e) => {
                        setText(e.target.value)
                    }}
                    required
                    aria-label="Search photos, videos, or GIFs"
                    className={`min-w-0 flex-1 bg-transparent text-white placeholder-zinc-500 outline-none ${
                        compact
                            ? 'py-2.5 pr-2 text-sm sm:text-base'
                            : 'py-3 pr-2 text-base sm:py-3.5 sm:text-lg'
                    }`}
                    type="text"
                    placeholder="Search photos, videos, or GIFs..."
                />

                <button
                    type="submit"
                    className={`group/btn inline-flex shrink-0 cursor-pointer items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 via-purple-600 to-indigo-600 font-semibold text-white shadow-[0_8px_24px_-8px_rgba(124,58,237,0.85)] ring-1 ring-white/15 transition-all duration-200 hover:brightness-110 hover:shadow-[0_10px_28px_-6px_rgba(139,92,246,0.95)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-300 active:scale-[0.96] ${
                        compact
                            ? 'px-4 py-2.5 text-sm sm:px-6'
                            : 'px-5 py-3 text-sm sm:px-7 sm:py-3.5 sm:text-base'
                    }`}
                >
                    <span>Search</span>
                    <svg
                        className="hidden h-4 w-4 transition-transform duration-200 group-hover/btn:translate-x-0.5 sm:block"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                    >
                        <path d="M5 12h14" />
                        <path d="m13 6 6 6-6 6" />
                    </svg>
                </button>
            </form>
        </div>
    )
}

export default SearchBar
