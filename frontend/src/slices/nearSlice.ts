import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';

const BASE_URL = import.meta.env.VITE_API_URL;

export interface NearHotel {
  id: number;
  name: string;
  city: string;
  province: string;
  fromPriceCents: number;
  images: { url: string; alt: string }[];
  distanceKm: number;
}

interface NearState {
  hotels: NearHotel[];
  status: 'idle' | 'loading' | 'ready' | 'error';
  error: string | null;
}

const initialState: NearState = {
  hotels: [],
  status: 'idle',
  error: null,
};

// Asks the browser where the visitor is. The browser shows its own permission prompt first.
function getPosition(): Promise<GeolocationPosition> {
  return new Promise((resolve, reject) => {
    if (!('geolocation' in navigator)) {
      reject(new Error('This browser cannot share your location.'));
      return;
    }
    navigator.geolocation.getCurrentPosition(resolve, (problem) => {
      if (problem.code === problem.PERMISSION_DENIED) {
        reject(new Error('Location is switched off for this site. Allow it in your browser settings to see stays near you.'));
      } else {
        reject(new Error('Could not work out where you are. Try again.'));
      }
    }, { enableHighAccuracy: false, timeout: 10000, maximumAge: 5 * 60 * 1000 });
  });
}

export const findStaysNearMe = createAsyncThunk('near/findStaysNearMe', async () => {
  const position = await getPosition();

  // The position goes to the server for this one search and is not saved anywhere
  const { latitude, longitude } = position.coords;
  const response = await fetch(`${BASE_URL}/hotels/near?lat=${latitude}&lng=${longitude}`);
  if (!response.ok) {
    throw new Error('Could not load stays near you.');
  }
  const data = (await response.json()) as { hotels: NearHotel[] };
  return data.hotels;
});

const nearSlice = createSlice({
  name: 'near',
  initialState,
  reducers: {
    clearNear() {
      return initialState;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(findStaysNearMe.pending, (state) => {
        state.status = 'loading';
        state.error = null;
      })
      .addCase(findStaysNearMe.fulfilled, (state, action) => {
        state.hotels = action.payload;
        state.status = 'ready';
      })
      .addCase(findStaysNearMe.rejected, (state, action) => {
        state.status = 'error';
        state.error = action.error.message ?? 'Could not load stays near you.';
      });
  },
});

export const { clearNear } = nearSlice.actions;
export default nearSlice.reducer;