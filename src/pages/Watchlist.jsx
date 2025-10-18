import React from 'react'
import { useSelector } from 'react-redux'
import MovieCard from '../components/MovieCard'

export default function Watchlist(){
  const items = useSelector(s => s.watchlist.items)

  return (
    <div>
      <h3>My Watchlist</h3>
      {items.length === 0 ? (
        <div className="empty">Your watchlist is empty. Add movies from Home.</div>
      ) : (
        <div className="grid">
          {items.map(m => <MovieCard key={m.imdbID} movie={m} />)}
        </div>
      )}
    </div>
  )
}
