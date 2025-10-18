import { configureStore } from '@reduxjs/toolkit'
import moviesReducer from './moviesSlice'
import watchlistReducer from './watchlistSlice'

export default configureStore({
  reducer: {
    movies: moviesReducer,
    watchlist: watchlistReducer
  }
})
