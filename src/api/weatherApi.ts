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

function isRegionOrArea(name: string): boolean {
  const lower = name.toLowerCase()
  return (
    lower.includes("oblast") ||
    lower.includes("raion") ||
    lower.includes("region") ||
    lower.includes("область") ||
    lower.includes("район")
  )
}

export const getNearbyCityNamesByCoords = async (
  lat: number,
  lon: number,
  excludeCityName?: string,
): Promise<string[]> => {
  const excluded = (excludeCityName ?? "").toLowerCase()
  const result: string[] = []
  const seen = new Set<string>()

  const addCity = (name: string) => {
    const trimmed = name.trim()
    const lower = trimmed.toLowerCase()
    if (!trimmed || lower === excluded || seen.has(lower) || isRegionOrArea(trimmed)) {
      return false
    }
    seen.add(lower)
    result.push(trimmed)
    return true
  }

  try {
    const { data } = await weatherClient.get<FindResponseDTO>("/find", {
      params: { lat, lon, cnt: 10 },
    })
    for (const item of data.list ?? []) {
      addCity(item.name)
      if (result.length === 4) return result
    }
  } catch (error) {
    if (axios.isAxiosError(error)) {
      const status = error.response?.status
      if (status !== 401 && status !== 403 && status !== 404) {
        throw error
      }
    }
  }

  for (const fbCity of FALLBACK_NEARBY_CITIES) {
    addCity(fbCity)
    if (result.length === 4) break
  }

  return result
}