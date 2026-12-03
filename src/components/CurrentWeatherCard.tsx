import { Droplets, Gauge, Sunrise, Sunset, Wind } from "lucide-react"
import type { CurrentWeatherDTO } from "../types/weather.types"
import { degToCompass, formatCityTime, formatDayDuration } from "../utils/weatherFormatters"

interface CurrentWeatherCardProps {
  data: CurrentWeatherDTO
}

export function CurrentWeatherCard({ data }: CurrentWeatherCardProps) {
  const condition = data.weather[0]
  const iconUrl = condition
    ? `https://openweathermap.org/img/wn/${condition.icon}@2x.png`
    : undefined

  return (
    <section className="card current-weather-card" aria-label="Поточна погода">
      <div className="current-main">
        <div>
          <div className="current-location-row">
            <h1 className="city-title">
              {data.name}, {data.sys.country}
            </h1>
            <span className="local-time-badge">
             Місцевий час: {formatCityTime(Math.floor(Date.now() / 1000), data.timezone)}
            </span>
          </div>
          <p className="weather-desc">{condition?.description ?? "—"}</p>
        </div>

        <div className="temp-block">
          {iconUrl && (
            <img
              src={iconUrl}
              alt={condition?.description ?? data.name}
              className="weather-icon-lg"
            />
          )}
          <div>
            <div className="temp-now">{Math.round(data.main.temp)}°C</div>
            <div className="temp-feels">Відчувається як {Math.round(data.main.feels_like)}°C</div>
          </div>
        </div>
      </div>

      <div className="metrics-grid">
        <div className="metric-item">
          <Wind size={18} aria-hidden="true" />
          <div>
            <span className="metric-label">Вітер</span>
            <strong className="metric-value">
              {data.wind.speed.toFixed(1)} м/с · {degToCompass(data.wind.deg)}
            </strong>
          </div>
        </div>

        <div className="metric-item">
          <Sunrise size={18} aria-hidden="true" />
          <div>
            <span className="metric-label">Схід сонця</span>
            <strong className="metric-value">
              {formatCityTime(data.sys.sunrise, data.timezone)}
            </strong>
          </div>
        </div>

        <div className="metric-item">
          <Sunset size={18} aria-hidden="true" />
          <div>
            <span className="metric-label">Захід сонця</span>
            <strong className="metric-value">
              {formatCityTime(data.sys.sunset, data.timezone)}
            </strong>
          </div>
        </div>

        <div className="metric-item">
          <Gauge size={18} aria-hidden="true" />
          <div>
            <span className="metric-label">Тривалість дня</span>
            <strong className="metric-value">
              {formatDayDuration(data.sys.sunrise, data.sys.sunset)}
            </strong>
          </div>
        </div>

        {typeof data.main.humidity === "number" && (
          <div className="metric-item">
            <Droplets size={18} aria-hidden="true" />
            <div>
              <span className="metric-label">Вологість</span>
              <strong className="metric-value">{data.main.humidity}%</strong>
            </div>
          </div>
        )}
      </div>
    </section>
  )
}