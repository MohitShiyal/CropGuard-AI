'use client'

import React from 'react'
import {
  CloudSun,
  Sun,
  CloudRain,
  CloudLightning,
  Cloud,
  Droplets,
  Wind,
  Compass,
  MapPin,
  RefreshCw,
  SunMedium,
  Umbrella,
} from 'lucide-react'
import type { WeatherData } from '@/types/prediction'

interface WeatherWidgetProps {
  weatherData: WeatherData | null
  isLoading?: boolean
  onEditLocation: () => void
  onRefresh: () => void
}

export function WeatherWidget({
  weatherData,
  isLoading,
  onEditLocation,
  onRefresh,
}: WeatherWidgetProps) {
  if (isLoading || !weatherData) {
    return (
      <div className="rounded-3xl border border-border glass p-6 animate-pulse">
        <div className="h-6 w-40 bg-secondary rounded mb-4" />
        <div className="grid gap-4 sm:grid-cols-4">
          <div className="h-20 bg-secondary rounded-2xl" />
          <div className="h-20 bg-secondary rounded-2xl" />
          <div className="h-20 bg-secondary rounded-2xl" />
          <div className="h-20 bg-secondary rounded-2xl" />
        </div>
      </div>
    )
  }

  const cur = weatherData.current
  const forecast = weatherData.forecast || []

  const getWeatherIcon = (iconName: string) => {
    switch (iconName) {
      case 'sun':
        return <Sun className="h-7 w-7 text-amber-400 animate-spin-slow" />
      case 'cloud-rain':
      case 'cloud-drizzle':
        return <CloudRain className="h-7 w-7 text-blue-400" />
      case 'cloud-lightning':
        return <CloudLightning className="h-7 w-7 text-purple-400" />
      case 'cloud':
      case 'cloud-fog':
        return <Cloud className="h-7 w-7 text-slate-400" />
      default:
        return <CloudSun className="h-7 w-7 text-primary" />
    }
  }

  return (
    <div className="rounded-3xl border border-border glass p-6 glow-primary relative overflow-hidden">
      {/* Top Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border/40 pb-4 mb-5">
        <div className="flex items-center gap-2.5">
          <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-primary/15 text-primary">
            <CloudSun className="h-5 w-5" />
          </span>
          <div>
            <div className="flex items-center gap-2">
              <h3 className="font-display text-base font-bold text-foreground">
                Farm Weather Forecast
              </h3>
              <span className="rounded-full bg-primary/15 px-2 py-0.5 text-[10px] font-semibold text-primary">
                Live Open-Meteo
              </span>
            </div>
            <p className="text-xs text-muted-foreground flex items-center gap-1">
              <MapPin className="h-3 w-3 text-primary" />
              {weatherData.location}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onRefresh}
            className="flex h-8 w-8 items-center justify-center rounded-full border border-border bg-secondary/60 text-muted-foreground hover:text-foreground transition-colors"
            title="Refresh Live Weather"
          >
            <RefreshCw className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            onClick={onEditLocation}
            className="rounded-full border border-border/70 bg-secondary/80 px-3 py-1.5 text-xs font-semibold text-foreground hover:bg-secondary transition-colors"
          >
            Change Location 📍
          </button>
        </div>
      </div>

      {/* Main Today Weather Metric Cards */}
      <div className="grid gap-4 sm:grid-cols-4 mb-6">
        {/* Temperature */}
        <div className="rounded-2xl border border-border bg-card/60 p-4 flex items-center gap-3">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-amber-500/15">
            {getWeatherIcon(cur.icon)}
          </div>
          <div>
            <p className="text-[11px] text-muted-foreground font-medium">Current Temp</p>
            <h4 className="font-display text-2xl font-extrabold text-foreground">
              {cur.temperature}°C
            </h4>
            <p className="text-[10px] text-muted-foreground">Feels {cur.feels_like}°C · {cur.condition}</p>
          </div>
        </div>

        {/* Humidity */}
        <div className="rounded-2xl border border-border bg-card/60 p-4 flex items-center gap-3">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-500/15 text-blue-400">
            <Droplets className="h-6 w-6" />
          </div>
          <div>
            <p className="text-[11px] text-muted-foreground font-medium">Relative Humidity</p>
            <h4 className="font-display text-2xl font-extrabold text-foreground">
              {cur.humidity}%
            </h4>
            <p className="text-[10px] text-muted-foreground">
              {cur.humidity > 80 ? '⚠️ High Fungal Risk' : 'Normal Leaf Transpiration'}
            </p>
          </div>
        </div>

        {/* Rain Probability */}
        <div className="rounded-2xl border border-border bg-card/60 p-4 flex items-center gap-3">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-indigo-500/15 text-indigo-400">
            <Umbrella className="h-6 w-6" />
          </div>
          <div>
            <p className="text-[11px] text-muted-foreground font-medium">Rain Chance</p>
            <h4 className="font-display text-2xl font-extrabold text-foreground">
              {cur.rain_probability}%
            </h4>
            <p className="text-[10px] text-muted-foreground">
              {cur.rainfall_mm > 0 ? `${cur.rainfall_mm} mm logged` : '0 mm currently'}
            </p>
          </div>
        </div>

        {/* Wind Speed */}
        <div className="rounded-2xl border border-border bg-card/60 p-4 flex items-center gap-3">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-teal-500/15 text-teal-400">
            <Wind className="h-6 w-6" />
          </div>
          <div>
            <p className="text-[11px] text-muted-foreground font-medium">Wind Speed</p>
            <h4 className="font-display text-2xl font-extrabold text-foreground">
              {cur.wind_speed} <span className="text-xs font-normal">km/h</span>
            </h4>
            <p className="text-[10px] text-muted-foreground">UV Index: {cur.uv_index}</p>
          </div>
        </div>
      </div>

      {/* 5–7 Day Forecast Bar */}
      <div>
        <h5 className="text-xs font-bold text-foreground mb-3 flex items-center gap-1.5">
          <SunMedium className="h-4 w-4 text-primary" />
          Next 5–7 Days Agricultural Forecast
        </h5>
        <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-7 gap-2">
          {forecast.map((f, i) => (
            <div
              key={f.date || i}
              className={`flex flex-col items-center justify-between rounded-2xl border p-3 text-center transition-all ${
                i === 0
                  ? 'border-primary/50 bg-primary/10'
                  : 'border-border/60 bg-secondary/30 hover:border-primary/40'
              }`}
            >
              <p className="text-[11px] font-bold text-foreground">{f.day}</p>
              <div className="my-2">{getWeatherIcon(f.icon)}</div>
              <p className="text-xs font-extrabold text-foreground">
                {Math.round(f.temp_max)}° / <span className="text-muted-foreground">{Math.round(f.temp_min)}°</span>
              </p>
              <div className="mt-1 flex items-center gap-1 text-[10px] font-semibold text-blue-400">
                <Droplets className="h-2.5 w-2.5" />
                {f.rain_chance}%
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
