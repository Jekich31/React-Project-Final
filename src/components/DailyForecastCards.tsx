import type { DailyForecastGroup } from "../types/weather.types"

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
    <section className="card daily-section" aria-label="Прогноз на 5 днів">
      <h2 className="section-title">Прогноз на 5 днів</h2>
      <div className="daily-grid">
        {days.map((day) => {
          const isSelected = day.dateKey === selectedDate
          const iconUrl = `https://openweathermap.org/img/wn/${day.icon}@2x.png`

          return (
            <button
              key={day.dateKey}
              type="button"
              className={`daily-card ${isSelected ? "daily-card--active" : ""}`}
              aria-pressed={isSelected}
              onClick={() => onSelectDate(day.dateKey)}
            >
              <span className="daily-label">{day.label}</span>
              <img src={iconUrl} alt={day.description} className="daily-icon" />
              <div className="daily-temps">
                <span className="temp-max">{day.maxTemp}°</span>
                <span className="temp-min">{day.minTemp}°</span>
              </div>
              <span className="daily-desc">{day.description}</span>
            </button>
          )
        })}
      </div>
    </section>
  )
}