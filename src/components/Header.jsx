import React from 'react'
import { Link, useLocation } from 'react-router-dom'
import { useTheme } from '../context/ThemeContext'

function HeaderComponent(){
  const { theme, toggle } = useTheme()
  const loc = useLocation()

  return (
    <header className="header">
      <div style={{display:'flex',alignItems:'center',gap:12}}>
        <h3 style={{margin:0}}>🎬 Movie Explorer</h3>
        <nav className="nav">
          <Link to="/">Home</Link>
          <Link to="/watchlist">Watchlist</Link>
        </nav>
      </div>

      <div>
        <button className="btn" onClick={toggle} aria-label="Toggle theme">
          {theme === 'light' ? '🌞' : '🌙'}
        </button>
      </div>
    </header>
  )
}

export default React.memo(HeaderComponent)
