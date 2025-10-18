const KEY = import.meta.env.VITE_OMDB_API_KEY
const BASE = 'https://www.omdbapi.com/'
const POSTER = 'http://img.omdbapi.com/'

export async function searchMovies(q){
  if(!q) return []
  const url = `${BASE}?apikey=${KEY}&s=${encodeURIComponent(q)}&type=movie`
  const res = await fetch(url)
  const data = await res.json()
  if(data.Response === 'True') return data.Search
  return []
}

export async function getMovieById(id){
  const url = `${BASE}?apikey=${KEY}&i=${id}`
  const res = await fetch(url)
  const data = await res.json()
  if(data.Response === 'True') return data
  return null
}

export function posterUrlById(id){
  // using OMDb poster API endpoint
  return `${POSTER}?apikey=${KEY}&i=${id}`
}
