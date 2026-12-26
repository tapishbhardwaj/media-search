import React from 'react'
import { setActiveTab } from '../redux/features/searchSlice'
import { useDispatch, useSelector } from 'react-redux'

const tabMeta = {
  photos: {
    label: 'Photos',
    icon: (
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
        <rect x="3" y="3" width="18" height="18" rx="3" />
        <circle cx="8.5" cy="8.5" r="1.5" />
        <path d="m21 15-4.5-4.5L5 21" />
      </svg>
    ),
  },
  videos: {
    label: 'Videos',
    icon: (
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
        <rect x="2" y="5" width="14" height="14" rx="2.5" />
        <path d="m16 10 5-3v10l-5-3z" />
      </svg>
    ),
  },
  gif: {
    label: 'GIFs',
    icon: (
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
        <rect x="2" y="4" width="20" height="16" rx="3" />
        <path d="M9.5 10.5H7.2a1.2 1.2 0 0 0-1.2 1.2v.6a1.2 1.2 0 0 0 1.2 1.2h1.3v-1.2H7.6" />
        <path d="M12.5 10.5v3" />
        <path d="M17.5 10.5h-2.5v3" />
        <path d="M15 12h2" />
      </svg>
    ),
  },
}

const Tab = ({ compact = false }) => {
  const tabs = ['photos', 'videos', 'gif']
  const dispatch = useDispatch()
  const activeTab = useSelector((state) => state.search.activeTab)

  return (
    <div
      className={`inline-flex max-w-full flex-wrap items-center gap-1 rounded-2xl border border-[#5e3822]/40 bg-[#120d0a]/88 p-1.5 backdrop-blur-xl ${
        compact ? 'w-fit' : 'justify-center shadow-[0_12px_32px_-16px_rgba(0,0,0,0.75)]'
      }`}
      role="tablist"
      aria-label="Media category"
    >
      {tabs.map(function (elem, idx) {
        const isActive = activeTab == elem
        const meta = tabMeta[elem] || { label: elem, icon: null }
        return (
          <button
            type="button"
            role="tab"
            aria-selected={isActive}
            key={idx}
            onClick={() => {
              dispatch(setActiveTab(elem))
            }}
            className={`inline-flex cursor-pointer items-center gap-2 rounded-xl px-4 py-2 text-sm font-medium capitalize transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400/75 active:scale-[0.96] sm:px-5 ${
              isActive
                ? 'bg-gradient-to-r from-[#0066ff] via-[#0099ff] to-[#00c8ff] text-white shadow-[0_8px_24px_-6px_rgba(0,153,255,0.92)] ring-1 ring-white/20'
                : 'text-zinc-300 hover:bg-[#3a2419]/40 hover:text-white'
            }`}
          >
            <span className={isActive ? 'text-white' : 'text-[#c49a7c]'}>
              {meta.icon}
            </span>
            <span>{meta.label}</span>
          </button>
        )
      })}
    </div>
  )
}

export default Tab
