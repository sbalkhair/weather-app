import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";

export interface WeatherApi {
  latitude: number;
  longitude: number;
  generationtime_ms: number;
  utc_offset_seconds: number;
  timezone: string;
  timezone_abbreviation: string;
  elevation: number;
  current_units: CurrentUnits;
  current: Current;
}

export interface Current {
  time: string;
  interval: number;
  temperature_2m: number;
  is_day: number;
  rain: number;
}

export interface CurrentUnits {
  time: string;
  interval: string;
  temperature_2m: string;
  is_day: string;
  rain: string;
}

export const fetchWeather = createAsyncThunk<WeatherApi>("weatherApi/fetchWeather", async () => {
  if (!navigator.geolocation) {
    throw new Error("Geolocation is not supported by your browser.");
  }
  // Wrap geolocation in a Promise so we can await it
  const position = await new Promise<GeolocationPosition>((resolve, reject) => {
    navigator.geolocation.getCurrentPosition(resolve, reject, { enableHighAccuracy: true, timeout: 5000, maximumAge: 0 });
  });
  const latitude = position.coords.latitude;
  const longitude = position.coords.longitude;
  const res = await fetch(
    `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,is_day,rain&timezone=Africa%2FCairo&forecast_days=1`
  );
  const data = await res.json();
  return data as WeatherApi;
});
type InitialSateType = {
  result: null | string;
  weather: null | WeatherApi;
  isLoading: boolean;
};
const initialState: InitialSateType = {
  result: null as string | null, // Initialize result as null
  weather: null,
  isLoading: false
};
export const weatherSlice = createSlice({
  name: "weatherApi",
  initialState,
  reducers: {
    changeResult: (state, action) => {
      state.result = action.payload; // Update the result with the payload from the action
    }
  },
  extraReducers: (builder) => {
    builder.addCase(fetchWeather.fulfilled, (state, action) => {
      console.log(state, action);
      state.isLoading = false;
      state.weather = action.payload;
    });
    builder.addCase(fetchWeather.rejected, (state, action) => {
      state.isLoading = false;
    });
    builder.addCase(fetchWeather.pending, (state) => {
      state.isLoading = true;
      state.result = "Loading location...";
    });
  }
});

export const { changeResult } = weatherSlice.actions;

export default weatherSlice.reducer;
