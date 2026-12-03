import type { DailyForecastGroup } from "../types/weather.types"
import styles from "./DailyForecastCards.module.css"
interface DailyForecastCardsProps {
  days: DailyForecastGroup[]
  selectedDate: string
  onSelectDate: (dateKey: string) => void
}

export function DailyForecastCards({
  days,
  selectedDate,
  onSelectDate,
}: DailyForecastCardsProps) {
  return (
    <section className={styles.card + " " + styles.dailySection} aria-label="Прогноз на 5 днів">
      <h2 className={styles.sectionTitle}>Прогноз на 5 днів</h2>
      <div className={styles.dailyGrid}>
        {days.map((day) => {
          const isSelected = day.dateKey === selectedDate
          const iconUrl = `https://openweathermap.org/img/wn/${day.icon}@2x.png`

          return (
            <button
              key={day.dateKey}
              type="button"
              className={styles.dailyCard + " " + (isSelected ? styles.dailyCardActive : "")}
              aria-pressed={isSelected}
              onClick={() => onSelectDate(day.dateKey)}
            >
              <span className={styles.dailyLabel}>{day.label}</span>
              <img src={iconUrl} alt={day.description} className={styles.dailyIcon} />
              <div className={styles.dailyTemps}>
                <span className={styles.tempMax}>{day.maxTemp}°</span>
                <span className={styles.tempMin}>{day.minTemp}°</span>
              </div>
              <span className={styles.dailyDesc}>{day.description}</span>
            </button>
          )
        })}
      </div>
    </section>
  )
}