import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { addMovie, removeMovie } from '../store/watchlistSlice'
import { posterUrlById } from '../api/omdb'

function MovieCard({ movie }){
  const dispatch = useDispatch()
  const watchlist = useSelector(s => s.watchlist.items)
  const exists = watchlist.find(m => m.imdbID === movie.imdbID)
  const poster = (movie.Poster && movie.Poster !== 'N/A') ? movie.Poster : posterUrlById(movie.imdbID)

  return (
    <div className="card">
      <img className="poster" src={poster} alt={movie.Title} onError={(e)=>{ e.currentTarget.src = 'https://via.placeholder.com/300x450?text=No+Image' }} />
      <div className="title">{movie.Title}</div>
      <div className="small">{movie.Year}</div>
      <div className="actions">
        {exists ? (
          <button className="btn" onClick={()=>dispatch(removeMovie(movie.imdbID))}>Remove</button>
        ) : (
          <button className="btn" onClick={()=>dispatch(addMovie(movie))}>Add to Watchlist</button>
        )}
      </div>
    </div>
  )
}

export default React.memo(MovieCard)
