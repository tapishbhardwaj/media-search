import {fetchPhotos , fetchVideos , fetchGIF} from'../api/mediaApi'
import {setQuery , setLoading , setError , setResults} from '../redux/features/searchSlice'
import { useDispatch , useSelector } from 'react-redux'
import React , {useEffect} from 'react'
import ResultCard from './ResultCard'

const masonrySkeletonHeights = [
  'h-64', 'h-80', 'h-56', 'h-72',
  'h-72', 'h-60', 'h-80', 'h-64',
  'h-56', 'h-72', 'h-64', 'h-76',
]

const ResultGrid = () => {
     const dispatch = useDispatch()
    const {query , activeTab , results , loading , error} = useSelector((store) => store.search)

   
    
        useEffect(function(){
          if(!query) return
             const getData = async () =>{
          try{
               dispatch(setLoading())
                 let data = []

        if(activeTab == 'photos'){
             let response = await fetchPhotos(query)
             data = response.map((item) =>({
               id : item.id,
               type : 'photos',
               title : item.alt_description ,
               thumbnail : item.urls.small,
               src : item.urls.full,
               url : item.links.html
             }))
        }

        if(activeTab == 'videos'){
             let response = await fetchVideos(query)
             data = response.map((item) =>({
               id : item.id,
               type : 'videos',
               title : item.user || 'video',
               thumbnail: item.videos.medium.thumbnail,
               src: item.videos.medium.url ,
               url: item.url
             }))
          //    yaha pe response ke baad .videos tha 
        }

        if(activeTab == 'gif'){
             let response = await fetchGIF(query)
             data = response.map((item) => ({
               id: item.id,
               type: 'gif',
               title: item.title || 'GIF',
               thumbnail: item.images.fixed_width_small.url,
               src: item.images.original.url ,
                url: item.url

  }));
        }
        dispatch(setResults(data)) 
          }
          catch(err){
               dispatch(setError(err.message))
          }

        }
            getData()
        }, [query , activeTab, dispatch ] )

        if(error) {
          return (
            <div className="animate-fade-up mx-auto my-12 flex max-w-lg flex-col items-center rounded-2xl border border-red-500/25 bg-red-500/[0.06] px-6 py-12 text-center backdrop-blur-md">
              <span className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-red-500/15 text-red-400 ring-1 ring-red-500/25">
                <svg
                  className="h-7 w-7"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <circle cx="12" cy="12" r="9" />
                  <path d="M12 8v4" />
                  <path d="M12 16h.01" />
                </svg>
              </span>
              <h3 className="text-xl font-semibold text-white">Something went wrong</h3>
              <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                {error}
              </p>
            </div>
          )
        }

        if(loading) {
          if (activeTab === 'videos') {
            return (
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4" aria-label="Loading video results">
                {Array.from({ length: 8 }).map((_, idx) => (
                  <div
                    key={idx}
                    className="overflow-hidden rounded-2xl border border-[#5e3822]/30 bg-[#0f1014]"
                  >
                    <div className="skeleton-shimmer aspect-video w-full" />
                    <div className="flex items-center justify-between px-4 py-3.5">
                      <div className="skeleton-shimmer h-3.5 w-2/3 rounded-full" />
                      <div className="skeleton-shimmer h-3.5 w-10 rounded-full" />
                    </div>
                  </div>
                ))}
              </div>
            )
          }

          return (
            <div className="columns-1 gap-5 sm:columns-2 lg:columns-3 xl:columns-4" aria-label="Loading media results">
              {masonrySkeletonHeights.map((heightClass, idx) => (
                <div
                  key={idx}
                  className={`skeleton-shimmer mb-5 break-inside-avoid rounded-2xl border border-[#5e3822]/30 bg-[#0f1014] ${heightClass}`}
                />
              ))}
            </div>
          )
        }

        if(results.length === 0) {
          return (
            <div className="animate-fade-up mx-auto my-12 flex max-w-lg flex-col items-center rounded-2xl border border-[#5e3822]/40 bg-[#120d0a]/85 px-6 py-14 text-center backdrop-blur-md">
              <span className="mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-[#0099ff]/12 text-sky-300 ring-1 ring-sky-400/30 shadow-[0_0_28px_-8px_rgba(0,153,255,0.45)]">
                <svg
                  className="h-8 w-8"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.7"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <circle cx="11" cy="11" r="7" />
                  <path d="m20 20-3.5-3.5" />
                  <path d="M8.5 11h5" />
                </svg>
              </span>
              <h3 className="text-xl font-semibold text-white">No results found</h3>
              <p className="mt-2 max-w-sm text-sm leading-relaxed text-zinc-400">
                We couldn&apos;t find any {activeTab === 'gif' ? 'GIFs' : activeTab} matching{' '}
                <span className="text-zinc-200">&ldquo;{query}&rdquo;</span>. Try a different keyword or switch categories.
              </p>
            </div>
          )
        }

        const isVideoTab = activeTab === 'videos'

  return (
    <div className="w-full">
      <div className="mb-5 flex items-center justify-between text-xs font-medium text-zinc-400 sm:text-sm">
        <span>
          {results.length} {results.length === 1 ? 'result' : 'results'} in{' '}
          <span className="capitalize text-sky-300">
            {activeTab === 'gif' ? 'GIFs' : activeTab}
          </span>
        </span>
      </div>

      {isVideoTab ? (
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {results.map((item, idx) => (
            <div
              key={item.id ?? idx}
              className="animate-fade-up min-w-0"
              style={{ animationDelay: `${Math.min(idx, 10) * 35}ms` }}
            >
              <ResultCard item={item} />
            </div>
          ))}
        </div>
      ) : (
        <div className="columns-1 gap-5 sm:columns-2 lg:columns-3 xl:columns-4">
          {results.map((item, idx) => (
            <div
              key={item.id ?? idx}
              className="animate-fade-up mb-5 break-inside-avoid"
              style={{ animationDelay: `${Math.min(idx, 10) * 35}ms` }}
            >
              <ResultCard item={item} />
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default ResultGrid
