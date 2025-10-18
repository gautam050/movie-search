import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import { searchMovies } from '../api/omdb'

export const fetchMovies = createAsyncThunk('movies/fetch', async (q)=>{
  const data = await searchMovies(q)
  return data
})

const moviesSlice = createSlice({
  name: 'movies',
  initialState: { items: [], status: 'idle' },
  reducers: {},
  extraReducers: (builder)=>{
    builder
      .addCase(fetchMovies.pending, (state)=>{ state.status = 'loading' })
      .addCase(fetchMovies.fulfilled, (state, action)=>{ state.status = 'succeeded'; state.items = action.payload })
      .addCase(fetchMovies.rejected, (state)=>{ state.status = 'failed'; state.items = [] })
  }
})

export default moviesSlice.reducer
