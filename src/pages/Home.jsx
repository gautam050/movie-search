import React, { useState, useMemo, useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { fetchMovies } from '../store/moviesSlice'
import MovieCard from '../components/MovieCard'

export default function Home(){
  const [q, setQ] = useState('')
  const dispatch = useDispatch()
  const { items, status } = useSelector(s => s.movies)

  useEffect(()=>{
    const id = setTimeout(()=>{
      if(q.trim()) dispatch(fetchMovies(q.trim()))
    }, 500)
    return ()=>clearTimeout(id)
  },[q, dispatch])

  const list = useMemo(()=>items || [], [items])

  return (
    <div>
      <div className="search">
        <input className="input" placeholder="Search movies by title..." value={q} onChange={e=>setQ(e.target.value)} />
      </div>

      {status === 'loading' && <p>Loading...</p>}

      {list.length === 0 && status !== 'loading' ? (
        <div className="empty">Search for movies to see results.</div>
      ) : (
        <div className="grid">
          {list.map(m => <MovieCard key={m.imdbID} movie={m} />)}
        </div>
      )}
    </div>
  )
}
