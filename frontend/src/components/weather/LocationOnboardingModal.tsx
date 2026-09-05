'use client'

import React, { useState } from 'react'
import {
  MapPin,
  Navigation,
  Check,
  X,
  Loader2,
  Sparkles,
  Leaf,
  Layers,
  Droplets,
  Calendar,
} from 'lucide-react'
import { authApi } from '@/services/api'
import type { UserProfile } from '@/types/prediction'

interface LocationOnboardingModalProps {
  isOpen: boolean
  user: UserProfile | null
  onClose: () => void
  onSaved: (updatedUser: UserProfile) => void
}

const COMMON_INDIAN_HUBS = [
  'Nashik, Maharashtra',
  'Pune, Maharashtra',
  'Nagpur, Maharashtra',
  'Karnal, Haryana',
  'Ludhiana, Punjab',
  'Surat, Gujarat',
  'Ahmedabad, Gujarat',
  'Indore, Madhya Pradesh',
  'Guntur, Andhra Pradesh',
  'Jaipur, Rajasthan',
  'Varanasi, Uttar Pradesh',
]

const CROPS = [
  { label: '🍅 Tomato', val: 'Tomato' },
  { label: '🥔 Potato', val: 'Potato' },
  { label: '🌾 Rice / Paddy', val: 'Rice' },
  { label: '🌾 Wheat', val: 'Wheat' },
  { label: '🌽 Maize', val: 'Maize' },
  { label: '🌶️ Chilli', val: 'Chilli' },
  { label: '🧅 Onion', val: 'Onion' },
  { label: '⚪ Cotton', val: 'Cotton' },
  { label: '🍆 Brinjal', val: 'Brinjal' },
  { label: '🥬 Vegetables', val: 'Vegetables' },
  { label: '🍎 Fruits', val: 'Fruits' },
]

export function LocationOnboardingModal({
  isOpen,
  user,
  onClose,
  onSaved,
}: LocationOnboardingModalProps) {
  const [locationName, setLocationName] = useState(user?.location_name || 'Nashik, Maharashtra')
  const [latitude, setLatitude] = useState<number | undefined>(user?.latitude || 19.9975)
  const [longitude, setLongitude] = useState<number | undefined>(user?.longitude || 73.7898)
  const [mainCrop, setMainCrop] = useState(user?.main_crop || 'Tomato')
  const [cropAgeDays, setCropAgeDays] = useState(user?.crop_age_days || 30)
  const [soilType, setSoilType] = useState(user?.soil_type || 'Loamy')
  const [irrigationMethod, setIrrigationMethod] = useState(user?.irrigation_method || 'Drip')
  const [isDetectingLocation, setIsDetectingLocation] = useState(false)
  const [isSaving, setIsSaving] = useState(false)
  const [geoMsg, setGeoMsg] = useState<string | null>(null)
  const [error, setError] = useState<string | null>(null)

  if (!isOpen) return null

  const handleUseCurrentLocation = () => {
    if (!navigator.geolocation) {
      setGeoMsg('Geolocation is not supported by your browser. Please enter location manually.')
      return
    }

    setIsDetectingLocation(true)
    setGeoMsg(null)

    navigator.geolocation.getCurrentPosition(
      (position) => {
        const lat = position.coords.latitude
        const lon = position.coords.longitude
        setLatitude(lat)
        setLongitude(lon)
        setLocationName(`Farm (${lat.toFixed(3)}°N, ${lon.toFixed(3)}°E)`)
        setGeoMsg('✓ GPS Coordinates detected successfully!')
        setIsDetectingLocation(false)
      },
      (err) => {
        console.warn('Geolocation denied or failed:', err)
        setGeoMsg('Location access denied. Please type your Village / District manually.')
        setIsDetectingLocation(false)
      },
      { timeout: 10000, enableHighAccuracy: true }
    )
  }

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSaving(true)
    setError(null)
    try {
      const updated = await authApi.updateProfile({
        location_name: locationName,
        latitude,
        longitude,
        main_crop: mainCrop,
        crop_age_days: Number(cropAgeDays),
        soil_type: soilType,
        irrigation_method: irrigationMethod,
      })
      onSaved(updated)
      onClose()
    } catch (err: any) {
      setError(err.message || 'Failed to update farm profile')
    } finally {
      setIsSaving(false)
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-md animate-fade-in">
      <div className="relative max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-3xl border border-border glass p-6 sm:p-8 shadow-2xl">
        <button
          type="button"
          onClick={onClose}
          className="absolute right-5 top-5 rounded-full p-2 text-muted-foreground hover:bg-secondary hover:text-foreground"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="mb-6 flex items-center gap-3">
          <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/20 text-primary">
            <MapPin className="h-6 w-6" />
          </span>
          <div>
            <h3 className="font-display text-xl font-bold text-foreground">
              Farm Location & Crop Setup
            </h3>
            <p className="text-xs text-muted-foreground">
              Personalize real-time weather forecasts and automated crop alerts for your farm.
            </p>
          </div>
        </div>

        {error && (
          <div className="mb-4 rounded-xl border border-destructive/30 bg-destructive/10 p-3 text-xs text-destructive font-medium">
            {error}
          </div>
        )}

        <form onSubmit={handleSave} className="space-y-4">
          {/* OPTION A: GPS Button */}
          <div className="rounded-2xl border border-primary/30 bg-primary/10 p-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <p className="text-xs font-bold text-foreground flex items-center gap-1.5">
                  <Navigation className="h-4 w-4 text-primary" />
                  OPTION A: Use GPS Location
                </p>
                <p className="text-[11px] text-muted-foreground">
                  Auto-detect exact latitude & longitude via your browser.
                </p>
              </div>
              <button
                type="button"
                onClick={handleUseCurrentLocation}
                disabled={isDetectingLocation}
                className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-primary px-4 py-2 text-xs font-semibold text-primary-foreground shadow-sm hover:opacity-90 disabled:opacity-50"
              >
                {isDetectingLocation ? (
                  <Loader2 className="h-3.5 w-3.5 animate-spin" />
                ) : (
                  <Navigation className="h-3.5 w-3.5" />
                )}
                Detect GPS
              </button>
            </div>
            {geoMsg && <p className="mt-2 text-[11px] font-medium text-primary">{geoMsg}</p>}
          </div>

          {/* OPTION B: Manual Entry */}
          <div>
            <label className="mb-1 block text-xs font-semibold text-muted-foreground">
              OPTION B: Enter Village, District or State Manually
            </label>
            <div className="relative">
              <MapPin className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <input
                type="text"
                required
                value={locationName}
                onChange={(e) => setLocationName(e.target.value)}
                placeholder="e.g. Nashik, Maharashtra or Karnal, Haryana"
                className="w-full rounded-xl border border-border bg-secondary/60 py-2.5 pl-10 pr-4 text-xs sm:text-sm text-foreground focus:border-primary focus:outline-none"
              />
            </div>
          </div>

          {/* Quick Indian Hubs Pills */}
          <div>
            <span className="text-[11px] text-muted-foreground block mb-1.5">
              Or pick an agricultural hub:
            </span>
            <div className="flex flex-wrap gap-1.5">
              {COMMON_INDIAN_HUBS.map((hub) => (
                <button
                  key={hub}
                  type="button"
                  onClick={() => setLocationName(hub)}
                  className={`rounded-lg px-2.5 py-1 text-[11px] font-medium transition-all ${
                    locationName === hub
                      ? 'bg-primary text-primary-foreground'
                      : 'border border-border/60 bg-secondary/40 text-muted-foreground hover:text-foreground'
                  }`}
                >
                  {hub.split(',')[0]}
                </button>
              ))}
            </div>
          </div>

          <div className="border-t border-border/40 pt-4 grid gap-4 sm:grid-cols-2">
            {/* Main Crop */}
            <div>
              <label className="mb-1 block text-xs font-semibold text-muted-foreground">
                Main Crop
              </label>
              <select
                value={mainCrop}
                onChange={(e) => setMainCrop(e.target.value)}
                className="w-full rounded-xl border border-border bg-secondary/60 py-2.5 px-3 text-xs sm:text-sm text-foreground focus:border-primary focus:outline-none"
              >
                {CROPS.map((c) => (
                  <option key={c.val} value={c.val}>
                    {c.label}
                  </option>
                ))}
              </select>
            </div>

            {/* Crop Age */}
            <div>
              <label className="mb-1 block text-xs font-semibold text-muted-foreground">
                Crop Age (Approx. Days)
              </label>
              <input
                type="number"
                min={1}
                max={365}
                value={cropAgeDays}
                onChange={(e) => setCropAgeDays(Number(e.target.value))}
                className="w-full rounded-xl border border-border bg-secondary/60 py-2.5 px-3 text-xs sm:text-sm text-foreground focus:border-primary focus:outline-none"
              />
            </div>

            {/* Soil Type */}
            <div>
              <label className="mb-1 block text-xs font-semibold text-muted-foreground">
                Soil Type (Optional)
              </label>
              <select
                value={soilType}
                onChange={(e) => setSoilType(e.target.value)}
                className="w-full rounded-xl border border-border bg-secondary/60 py-2.5 px-3 text-xs sm:text-sm text-foreground focus:border-primary focus:outline-none"
              >
                <option value="Loamy">Loamy Soil (दोमट)</option>
                <option value="Black Cotton">Black Cotton Soil (काली मिट्टी)</option>
                <option value="Clay">Clayey Soil (चिकनी मिट्टी)</option>
                <option value="Sandy">Sandy Loam (बलुई मिट्टी)</option>
                <option value="Alluvial">Alluvial (जलोढ़ मिट्टी)</option>
              </select>
            </div>

            {/* Irrigation Method */}
            <div>
              <label className="mb-1 block text-xs font-semibold text-muted-foreground">
                Irrigation Method
              </label>
              <select
                value={irrigationMethod}
                onChange={(e) => setIrrigationMethod(e.target.value)}
                className="w-full rounded-xl border border-border bg-secondary/60 py-2.5 px-3 text-xs sm:text-sm text-foreground focus:border-primary focus:outline-none"
              >
                <option value="Drip">Drip Irrigation (टपक)</option>
                <option value="Flood">Flood / Furrow (खुला पानी)</option>
                <option value="Sprinkler">Sprinkler (फव्वारा)</option>
                <option value="Rainfed">Rainfed (वर्षा आधारित)</option>
              </select>
            </div>
          </div>

          <div className="pt-2">
            <button
              type="submit"
              disabled={isSaving}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-primary py-3 text-sm font-semibold text-primary-foreground shadow-sm transition-transform hover:scale-[1.02] active:scale-95 disabled:opacity-60"
            >
              {isSaving ? <Loader2 className="h-4 w-4 animate-spin" /> : <Check className="h-4 w-4" />}
              Save Farm Location & Activate Alerts
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
