import {fetchPhotos , fetchVideos , fetchGIF} from'../api/mediaApi'
import {setQuery , setLoading , setError , setResults} from '../redux/features/searchSlice'
import { useDispatch , useSelector } from 'react-redux'
import React , {useEffect} from 'react'
import ResultCard from './ResultCard'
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

        if(error) return <h1>error</h1>
        if(loading) return <h1>Loading...</h1>

  return (
    <div className='flex flex-wrap gap-6 px-10 py-6 justify-between w-full overflow-auto'>
        {results.map((item,idx) => {
          return <div key={idx}>
            
              <ResultCard item={item} />
          </div>
        })}
    </div>
  )
}

export default ResultGrid
