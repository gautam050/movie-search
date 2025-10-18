import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Header from './components/Header'
import Home from './pages/Home'
import Watchlist from './pages/Watchlist'

export default function App(){
  return (
    <div>
      <Header />
      <main className="container">
        <Routes>
          <Route path="/" element={<Home/>} />
          <Route path="/watchlist" element={<Watchlist/>} />
        </Routes>
      </main>
    </div>
  )
}
