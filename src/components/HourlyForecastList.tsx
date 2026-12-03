import styles from "./HourlyForecastList.module.css"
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
    <section className={styles.hourlySection} aria-label={title}>
      <h2 className={styles.sectionTitle}>{title}</h2>

      {items.length === 0 ? (
        <p className={styles.emptyText}>Для цього періоду немає доступних інтервалів прогнозу.</p>
      ) : (
        <div className={styles.hourlyStrip} role="list">
          {items.map((item) => {
            const condition = item.weather[0]
            const iconUrl = condition
              ? `https://openweathermap.org/img/wn/${condition.icon}.png`
              : undefined

            return (
              <div key={item.dt} className={styles.hourlySlot} role="listitem">
                <span className={styles.hourlyTime}>{formatCityTime(item.dt, timezone)}</span>
                {iconUrl && (
                  <img
                    src={iconUrl}
                    alt={condition?.description ?? ""}
                    className={styles.hourlyIcon}
                  />
                )}
                <strong className={styles.hourlyTemp}>{Math.round(item.main.temp)}°C</strong>
                <span className={styles.hourlyDesc}>{condition?.description ?? ""}</span>
                <span className={styles.hourlyWind}>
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