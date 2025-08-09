"use client";

import { fetchWeather } from "@/app/redux/feature/weather/weatherSlice";
import { AppDispatch, RootState } from "@/app/redux/store";
import { Loader2, RefreshCcw } from "lucide-react";
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Card, CardContent } from "./ui/card";

const Weather = () => {
  const [error, setError] = useState(null);

  const dispatch: AppDispatch = useDispatch();
  const weather = useSelector((state: RootState) => state.weather.weather);
  const isLoading = useSelector((state: RootState) => state.weather.isLoading);

  useEffect(() => {
    dispatch(fetchWeather());
  }, []); // Empty dependency array ensures this runs once on mount

  return (
    <div className='flex items-center justify-center h-screen'>
      <Card className='min-w-sm bg-white/10 text-white h-60 overflow-hidden'>
        <CardContent>
          <div className='flex flex-col items-center space-y-3.5 justify-between'>
            <h2 className='text-3xl  bg-blue-300 p-2  rounded-xl font-bold'>Weather Today</h2>
            <div className='flex gap-4 '>
              <div>{weather?.current.time.toString().slice(0, 10)}</div>
              <div>{weather?.current.time.toString().slice(11)}</div>
            </div>
            <div className='flex items-center justify-center'>
              {isLoading ? (
                <Loader2 className='size-10 animate-spin' />
              ) : (
                <div>
                  <div className='flex gap-x-10 items-center justify-between ' onClick={() => dispatch(fetchWeather())}>
                    <span className=' text-5xl font-bold'>
                      {weather?.current && Math.round(weather?.current.temperature_2m)}
                      <span className='text-lg h-full absolute font-light'>&deg;C</span>
                    </span>
                    <RefreshCcw className='cursor-pointer' />
                  </div>
                </div>
              )}
            </div>
            {error && <p className='text-red-500'>{error}</p>}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default Weather;
