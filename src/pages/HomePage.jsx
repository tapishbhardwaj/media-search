import React from 'react'
import SearchBar from '../components/SearchBar'
import Tab from '../components/Tab'
import { useSelector } from 'react-redux'
import ResultGrid from '../components/ResultGrid'

const HomePage = () => {

          const {query} = useSelector((store) => store.search)


  return (
    <div>
        
      
         <SearchBar />

            {query != '' ? <div><Tab /><ResultGrid /></div> : ''}

    </div>
  )
}

export default HomePage
 