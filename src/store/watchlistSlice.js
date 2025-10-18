import { createSlice } from '@reduxjs/toolkit'

const load = () => {
  try{ const s = localStorage.getItem('watchlist'); return s ? JSON.parse(s) : [] }catch(e){ return [] }
}

const save = (items)=>{
  try{ localStorage.setItem('watchlist', JSON.stringify(items)) }catch(e){}
}

const watchlistSlice = createSlice({
  name: 'watchlist',
  initialState: { items: load() },
  reducers: {
    addMovie(state, action){
      const exists = state.items.find(m => m.imdbID === action.payload.imdbID)
      if(!exists){ state.items.push(action.payload); save(state.items) }
    },
    removeMovie(state, action){
      state.items = state.items.filter(m => m.imdbID !== action.payload)
      save(state.items)
    }
  }
})

export const { addMovie, removeMovie } = watchlistSlice.actions
export default watchlistSlice.reducer
