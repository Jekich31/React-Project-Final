import axios from "axios"
import type {
  CurrentWeatherDTO,
  FindResponseDTO,
  ForecastResponseDTO,
} from "../types/weather.types"

const API_KEY = import.meta.env.VITE_OWM_API_KEY

export const FALLBACK_NEARBY_CITIES = ["Kyiv", "Vinnytsia", "Lviv", "Odesa"] as const

export const weatherClient = axios.create({
  baseURL: import.meta.env.VITE_OWM_BASE_URL ?? "https://api.openweathermap.org/data/2.5",
  timeout: 8000,
  params: {
    appid: API_KEY,
    units: "metric",
    lang: "uk",
  },
})

export const getCurrentWeatherByCity = async (city: string): Promise<CurrentWeatherDTO> => {
  const { data } = await weatherClient.get<CurrentWeatherDTO>("/weather", {
    params: { q: city },
  })
  return data
}

export const getCurrentWeatherByCoords = async (
  lat: number,
  lon: number,
): Promise<CurrentWeatherDTO> => {
  const { data } = await weatherClient.get<CurrentWeatherDTO>("/weather", {
    params: { lat, lon },
  })
  return data
}

export const getForecastByCity = async (city: string): Promise<ForecastResponseDTO> => {
  const { data } = await weatherClient.get<ForecastResponseDTO>("/forecast", {
    params: { q: city },
  })
  return data
}

export interface NearbyPlacesResult {
  mode: "find" | "fallback"
  places: CurrentWeatherDTO[]
  fallbackCities: string[]
}

export const getNearbyPlacesByCoords = async (
  lat: number,
  lon: number,
  excludeCityName?: string,
): Promise<NearbyPlacesResult> => {
  try {
    const { data } = await weatherClient.get<FindResponseDTO>("/find", {
      params: { lat, lon, cnt: 6 },
    })
    const filtered = (data.list ?? [])
      .filter((item) => item.name.toLowerCase() !== (excludeCityName ?? "").toLowerCase())
      .slice(0, 4)

    if (filtered.length >= 4) {
      return {
        mode: "find",
        places: filtered,
        fallbackCities: [],
      }
    }
  } catch (error) {
    if (axios.isAxiosError(error)) {
      const status = error.response?.status
      if (status !== 401 && status !== 403 && status !== 404) {
        throw error
      }
    }
  }

  const fallbackCities = FALLBACK_NEARBY_CITIES.filter(
    (c) => c.toLowerCase() !== (excludeCityName ?? "").toLowerCase(),
  ).slice(0, 4)

  return {
    mode: "fallback",
    places: [],
    fallbackCities,
  }
}