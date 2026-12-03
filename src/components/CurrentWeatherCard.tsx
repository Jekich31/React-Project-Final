import { Droplets, Gauge, Sunrise, Sunset, Wind } from "lucide-react"
import type { CurrentWeatherDTO } from "../types/weather.types"
import { degToCompass, formatCityTime, formatDayDuration } from "../utils/weatherFormatters"
import styles from "./CurrentWeatherCard.module.css"
interface CurrentWeatherCardProps {
  data: CurrentWeatherDTO
}

export function CurrentWeatherCard({ data }: CurrentWeatherCardProps) {
  const condition = data.weather[0]
  const iconUrl = condition
    ? `https://openweathermap.org/img/wn/${condition.icon}@2x.png`
    : undefined

  return (
    <section className={styles.card} aria-label="Поточна погода">
      <div className={styles.currentMain}>
        <div>
          <div className={styles.currentLocationRow}>
            <h1 className={styles.cityTitle}>
              {data.name}, {data.sys.country}
            </h1>
            <span className={styles.localTimeBadge}>
              Місцевий час: {formatCityTime(data.dt, data.timezone)}
            </span>
          </div>
          <p className={styles.weatherDesc}>{condition?.description ?? "—"}</p>
        </div>

        <div className={styles.tempBlock}>
          {iconUrl && (
            <img
              src={iconUrl}
              alt={condition?.description ?? data.name}
              className={styles.weatherIcon}
            />
          )}
          <div>
            <div className={styles.tempNow}>{Math.round(data.main.temp)}°C</div>
            <div className={styles.tempFeels}>Відчувається як {Math.round(data.main.feels_like)}°C</div>
          </div>
        </div>
      </div>

      <div className={styles.metricsGrid}>
        <div className={styles.metricItem}>
          <Wind size={18} aria-hidden="true" />
          <div>
            <span className={styles.metricLabel}>Вітер</span>
            <strong className={styles.metricValue}>
              {data.wind.speed.toFixed(1)} м/с · {degToCompass(data.wind.deg)}
            </strong>
          </div>
        </div>

        <div className={styles.metricItem}>
          <Sunrise size={18} aria-hidden="true" />
          <div>
            <span className={styles.metricLabel}>Схід сонця</span>
            <strong className={styles.metricValue}>
              {formatCityTime(data.sys.sunrise, data.timezone)}
            </strong>
          </div>
        </div>

        <div className={styles.metricItem}>
          <Sunset size={18} aria-hidden="true" />
          <div>
            <span className={styles.metricLabel}>Захід сонця</span>
            <strong className={styles.metricValue}>
              {formatCityTime(data.sys.sunset, data.timezone)}
            </strong>
          </div>
        </div>

        <div className={styles.metricItem}>
          <Gauge size={18} aria-hidden="true" />
          <div>
            <span className={styles.metricLabel}>Тривалість дня</span>
            <strong className={styles.metricValue}>
              {formatDayDuration(data.sys.sunrise, data.sys.sunset)}
            </strong>
          </div>
        </div>

        {typeof data.main.humidity === "number" && (
          <div className={styles.metricItem}>
            <Droplets size={18} aria-hidden="true" />
            <div>
              <span className={styles.metricLabel}>Вологість</span>
              <strong className={styles.metricValue}>{data.main.humidity}%</strong>
            </div>
          </div>
        )}
      </div>
    </section>
  )
}