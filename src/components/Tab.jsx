import React from 'react'
import { setActiveTab } from '../redux/features/searchSlice'
import { useDispatch } from 'react-redux'
import { useSelector } from 'react-redux'
const Tab = () => {

    const tabs =['photos', 'videos', 'gif']
    const dispatch = useDispatch()
    const activeTab = useSelector((state) => state.search.activeTab)

  return (
    <div className='flex gap-10 p-10'>
      {tabs.map(function(elem, idx){
        return <button className= {`${(activeTab == elem?'bg-green-500':'bg-blue-500')} transition cursor-pointer text-white p-2 rounded active:scale-95 hover:bg-blue-700`} key={idx}
        onClick={() => {dispatch(setActiveTab(elem))}}>
          {elem}
        </button>
      })}
    </div>
  )
}

export default Tab
