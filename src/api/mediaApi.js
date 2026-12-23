import axios from "axios";
const UNSPLASH_KEY = import.meta.env.VITE_UNSPLASH_KEY;
const PIXABAY_KEY = import.meta.env.VITE_PIXABAY_KEY;
const GIPHY_KEY = import.meta.env.VITE_GIPHY_KEY;

export async function fetchPhotos(query , page=1, per_page=20) {
   const res = await axios.get('https://api.unsplash.com/search/photos', {
      params: {query: query, page: page, per_page: per_page}, 
      headers: {
         Authorization: `Client-ID ${UNSPLASH_KEY}`
      } 
    });
    return res.data.results;

}

export async function fetchGIF(query, per_page = 20) {
  const res = await axios.get(
    "https://api.giphy.com/v1/gifs/search",
    {
      params: {
        q: query,
        limit: per_page,
        api_key: GIPHY_KEY,
        rating: "g",
      },
    }
  );

  return res.data.data;
}



export async function fetchVideos(query, per_page = 20) {
     
  const res = await axios.get(
    "https://pixabay.com/api/videos/",
    {
      params: {
        key: PIXABAY_KEY,
        q: query,
        per_page: per_page,
      },
    }
  ); 
  return res.data.hits;
}
