import { useEffect, useMemo, useState } from "react"
import { useQueries, useQuery, useQueryClient } from "@tanstack/react-query"
import { useSearchParams } from "react-router"
import axios from "axios"
import {
  getCurrentWeatherByCity,
  getCurrentWeatherByCoords,
  getForecastByCity,
  getNearbyCityNamesByCoords,
} from "../api/weatherApi"
import { CityNotFoundState } from "../components/CityNotFoundState"
import { CurrentWeatherCard } from "../components/CurrentWeatherCard"
import { HourlyForecastList } from "../components/HourlyForecastList"
import { NearbyPlacesGrid } from "../components/NearbyPlacesGrid"
import type { Coords, CurrentWeatherDTO } from "../types/weather.types"
import { getShiftedDateKey } from "../utils/weatherFormatters"

const DEFAULT_CITY = "Vinnytsia"

export function TodayPage() {
  const queryClient = useQueryClient()
  const [searchParams, setSearchParams] = useSearchParams()
  const cityParam = searchParams.get("city")?.trim() ?? ""

  const [coords, setCoords] = useState<Coords | null>(null)
  const [geoResolved, setGeoResolved] = useState<boolean>(Boolean(cityParam))

  useEffect(() => {
    if (cityParam) {
      setGeoResolved(true)
      return
    }

    if (!("geolocation" in navigator)) {
      setGeoResolved(true)
      return
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        setCoords({
          lat: position.coords.latitude,
          lon: position.coords.longitude,
        })
        setGeoResolved(true)
      },
      () => {
        setCoords(null)
        setGeoResolved(true)
      },
      { timeout: 6000 },
    )
  }, [cityParam])

  const useCoordsQuery = !cityParam && geoResolved && coords !== null

  const cityWeatherQuery = useQuery({
    queryKey: ["weather", "current", cityParam || DEFAULT_CITY],
    queryFn: () => getCurrentWeatherByCity(cityParam || DEFAULT_CITY),
    enabled: Boolean(cityParam) || (geoResolved && coords === null),
  })

  const coordsWeatherQuery = useQuery({
    queryKey: ["weather", "coords", coords?.lat, coords?.lon],
    queryFn: () => getCurrentWeatherByCoords(coords!.lat, coords!.lon),
    enabled: useCoordsQuery,
  })

  const activeCurrent = useCoordsQuery ? coordsWeatherQuery.data : cityWeatherQuery.data
  const isCurrentLoading =
    !geoResolved || (useCoordsQuery ? coordsWeatherQuery.isLoading : cityWeatherQuery.isLoading)
  const currentError = useCoordsQuery ? coordsWeatherQuery.error : cityWeatherQuery.error
  const isCurrentError = useCoordsQuery ? coordsWeatherQuery.isError : cityWeatherQuery.isError

  const isNotFound =
    Boolean(cityParam) &&
    isCurrentError &&
    axios.isAxiosError(currentError) &&
    currentError.response?.status === 404

  const resolvedCityName = activeCurrent?.name ?? (cityParam || DEFAULT_CITY)

  const forecastQuery = useQuery({
    queryKey: ["weather", "forecast", resolvedCityName],
    queryFn: () => getForecastByCity(resolvedCityName),
    enabled: Boolean(resolvedCityName) && !isNotFound,
  })

  const nearbyNamesQuery = useQuery({
    queryKey: [
      "weather",
      "nearby-names",
      activeCurrent?.coord.lat,
      activeCurrent?.coord.lon,
      activeCurrent?.name,
    ],
    queryFn: () =>
      getNearbyCityNamesByCoords(
        activeCurrent!.coord.lat,
        activeCurrent!.coord.lon,
        activeCurrent!.name,
      ),
    enabled: Boolean(activeCurrent),
  })

  const nearbyCityQueries = useQueries({
    queries: (nearbyNamesQuery.data ?? []).map((cityName) => ({
      queryKey: ["weather", "current", cityName],
      queryFn: () => getCurrentWeatherByCity(cityName),
    })),
  })

  const nearbyPlaces = useMemo(
    () =>
      nearbyCityQueries
        .map((q) => q.data)
        .filter((item): item is CurrentWeatherDTO => Boolean(item)),
    [nearbyCityQueries],
  )

  const isNearbyLoading =
    nearbyNamesQuery.isLoading || nearbyCityQueries.some((q) => q.isLoading)

  const todayHourlyItems = useMemo(() => {
    if (!forecastQuery.data || !activeCurrent) return []
    const tz = forecastQuery.data.city.timezone
    const todayKey = getShiftedDateKey(activeCurrent.dt, tz)
    const filtered = forecastQuery.data.list.filter(
      (item) => getShiftedDateKey(item.dt, tz) === todayKey,
    )
    return filtered.length > 0 ? filtered : forecastQuery.data.list.slice(0, 8)
  }, [forecastQuery.data, activeCurrent])

  const handleSelectCity = (cityName: string) => {
    const matched = nearbyPlaces.find((p) => p.name === cityName)
    if (matched) {
      queryClient.setQueryData(["weather", "current", matched.name], matched)
    }
    setSearchParams({ city: cityName })
  }

  const handleResetDefaultCity = () => {
    setSearchParams({ city: DEFAULT_CITY })
  }

  if (isNotFound) {
    return <CityNotFoundState query={cityParam} onReset={handleResetDefaultCity} />
  }

  if (isCurrentLoading) {
    return (
      <div className="pageStack">
        <div className="card skeletonCard">Завантаження поточної погоди...</div>
        <div className="card skeletonCard">Завантаження погодинного прогнозу...</div>
      </div>
    )
  }

  if (isCurrentError || !activeCurrent) {
    return (
      <section className="card errorBox" role="alert">
        <h2>Не вдалося завантажити погоду</h2>
        <p>Перевірте підключення до мережі або правильність ключа API у файлі .env.</p>
        <button type="button" className="primaryBtn" onClick={handleResetDefaultCity}>
          Спробувати для {DEFAULT_CITY}
        </button>
      </section>
    )
  }

  return (
    <div className="pageStack">
      <CurrentWeatherCard data={activeCurrent} />

      <HourlyForecastList
        title="Погодинний прогноз на сьогодні"
        items={todayHourlyItems}
        timezone={forecastQuery.data?.city.timezone ?? activeCurrent.timezone}
      />

      <NearbyPlacesGrid
        places={nearbyPlaces}
        isLoading={isNearbyLoading}
        onSelectCity={handleSelectCity}
      />
    </div>
  )
}