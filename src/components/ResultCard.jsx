import React from 'react'
import { useDispatch } from 'react-redux';
import { addCollection, addedToast } from '../redux/features/collectionSlice';

const ResultCard = ({item}) => {

  const dispatch = useDispatch();

  const addToCollection = (item) => {
   dispatch(addCollection(item));
   dispatch(addedToast());
  }

  return (
    <div className='w-60 h-60 bg-white relative rounded'>
        <a target="_blank" className='h-full' href={item.url} >
          {item.type == 'photos'&& <img className='w-full h-full object-cover object-center' src={item.src} alt={item.title} />}
        {item.type == 'videos'? <video className='w-full h-full object-cover object-center' src={item.src} controls> </video>: ''}
        {item.type == 'gif'? <img  className='w-full h-full object-cover object-center'src={item.src} alt={item.title} />: ''}
        </a>
        
       <div id='bottom' className='text-white absolute bottom-0 flex justify-between items-center w-full'>{item.title}
       {(item.type === 'photos' || item.type === 'gif') && (
  <button onClick={() => addToCollection(item)} className='bg-blue-600 text-white rounded p-2 cursor-pointer'>
    Save
  </button>
)}
       </div>
                

    </div>
  )
}

export default ResultCard
