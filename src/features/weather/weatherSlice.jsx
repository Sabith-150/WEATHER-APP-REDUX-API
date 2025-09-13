import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

const API = 'https://api.openweathermap.org/data/2.5/weather';
const KEY = import.meta.env.VITE_OPENWEATHER_KEY;

// renamed -> fetchWeatherByCity ✅
export const fetchWeatherByCity = createAsyncThunk(
  'weather/fetchByCity',
  async ({ city, units = 'metric' }, { rejectWithValue }) => {
    if (!city || city.trim() === '') {
      return rejectWithValue({ message: 'Please enter a city name' });
    }

    try {
      const res = await fetch(
        `${API}?q=${encodeURIComponent(city)}&units=${units}&appid=${KEY}`
      );
      if (!res.ok) {
        const err = await res.json().catch(() => ({}));
        return rejectWithValue({ message: err.message || 'City not found' });
      }
      return await res.json();
    } catch (e) {
      return rejectWithValue({ message: e.message || 'Something went wrong' });
    }
  }
);

const slice = createSlice({
  name: 'weather',
  initialState: { data: null, status: 'idle', error: null },
  reducers: {
    clear: (state) => {
      state.data = null;
      state.status = 'idle';
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchWeatherByCity.pending, (state) => {
        state.status = 'loading';
        state.error = null;
      })
      .addCase(fetchWeatherByCity.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.data = action.payload;
      })
      .addCase(fetchWeatherByCity.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.payload?.message || 'City not found';
      });
  },
});

export const { clear } = slice.actions;
export default slice.reducer;
