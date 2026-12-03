import type { ForecastItemDTO } from "../types/weather.types"
import { degToCompass, formatCityTime } from "../utils/weatherFormatters"

interface HourlyForecastListProps {
  title?: string
  items: ForecastItemDTO[]
  timezone: number
}

export function HourlyForecastList({
  title = "Погодинний прогноз",
  items,
  timezone,
}: HourlyForecastListProps) {
  return (
    <section className="card hourly-section" aria-label={title}>
      <h2 className="section-title">{title}</h2>

      {items.length === 0 ? (
        <p className="empty-text">Для цього періоду немає доступних інтервалів прогнозу.</p>
      ) : (
        <div className="hourly-strip" role="list">
          {items.map((item) => {
            const condition = item.weather[0]
            const iconUrl = condition
              ? `https://openweathermap.org/img/wn/${condition.icon}.png`
              : undefined

            return (
              <div key={item.dt} className="hourly-slot" role="listitem">
                <span className="hourly-time">{formatCityTime(item.dt, timezone)}</span>
                {iconUrl && (
                  <img
                    src={iconUrl}
                    alt={condition?.description ?? ""}
                    className="hourly-icon"
                  />
                )}
                <strong className="hourly-temp">{Math.round(item.main.temp)}°C</strong>
                <span className="hourly-desc">{condition?.description ?? ""}</span>
                <span className="hourly-wind">
                  {item.wind.speed.toFixed(1)} м/с, {degToCompass(item.wind.deg)}
                </span>
              </div>
            )
          })}
        </div>
      )}
    </section>
  )
}