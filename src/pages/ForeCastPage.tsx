import { useEffect, useMemo, useState } from "react"
import { useQuery } from "@tanstack/react-query"
import { useSearchParams } from "react-router"
import axios from "axios"
import { getForecastByCity } from "../api/weatherApi"
import { CityNotFoundState } from "../components/CityNotFoundState"
import { DailyForecastCards } from "../components/DailyForecastCards"
import { HourlyForecastList } from "../components/HourlyForecastList"
import { groupForecastByDay } from "../utils/weatherFormatters"

const DEFAULT_CITY = "Vinnytsia"

export function ForecastPage() {
  const [searchParams, setSearchParams] = useSearchParams()
  const cityParam = searchParams.get("city")?.trim() || DEFAULT_CITY

  const forecastQuery = useQuery({
    queryKey: ["weather", "forecast", cityParam],
    queryFn: () => getForecastByCity(cityParam),
    enabled: Boolean(cityParam),
  })

  const days = useMemo(() => {
    if (!forecastQuery.data) return []
    return groupForecastByDay(forecastQuery.data.list, forecastQuery.data.city.timezone)
  }, [forecastQuery.data])

  const [selectedDate, setSelectedDate] = useState<string>("")

  useEffect(() => {
    if (days.length > 0 && !days.some((d) => d.dateKey === selectedDate)) {
      setSelectedDate(days[0].dateKey)
    }
  }, [days, selectedDate])

  const activeDay = useMemo(
    () => days.find((d) => d.dateKey === selectedDate) ?? days[0],
    [days, selectedDate],
  )

  const isNotFound =
    forecastQuery.isError &&
    axios.isAxiosError(forecastQuery.error) &&
    forecastQuery.error.response?.status === 404

  if (isNotFound) {
    return (
      <CityNotFoundState
        query={cityParam}
        onReset={() => setSearchParams({ city: DEFAULT_CITY })}
      />
    )
  }

  if (forecastQuery.isLoading) {
    return (
      <div className="page-stack">
        <div className="card skeleton-card">Завантаження прогнозу на 5 днів...</div>
      </div>
    )
  }

  if (forecastQuery.isError || !forecastQuery.data) {
    return (
      <section className="card error-box" role="alert">
        <h2>Помилка завантаження прогнозу</h2>
        <p>Не вдалося отримати дані прогнозу для міста «{cityParam}».</p>
      </section>
    )
  }

  return (
    <div className="page-stack">
      <div className="forecast-header-note">
        <h1>
          {forecastQuery.data.city.name}, {forecastQuery.data.city.country}
        </h1>
      </div>

      <DailyForecastCards
        days={days}
        selectedDate={activeDay?.dateKey ?? ""}
        onSelectDate={setSelectedDate}
      />

      <HourlyForecastList
        title={activeDay ? `Погодинно — ${activeDay.label}` : "Погодинний прогноз"}
        items={activeDay?.items ?? []}
        timezone={forecastQuery.data.city.timezone}
      />
    </div>
  )
}