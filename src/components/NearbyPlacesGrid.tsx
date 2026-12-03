import type { CurrentWeatherDTO } from "../types/weather.types"
import styles from "./NearbyPlacesGrid.module.css"
interface NearbyPlacesGridProps {
  places: CurrentWeatherDTO[]
  isLoading: boolean
  onSelectCity: (cityName: string) => void
}

export function NearbyPlacesGrid({ places, isLoading, onSelectCity }: NearbyPlacesGridProps) {
  return (
    <section className={styles.card + " " + styles.nearbySection} aria-label="Сусідні міста">
      <h2 className={styles.sectionTitle}>Сусідні міста</h2>

      {isLoading && places.length === 0 ? (
        <div className={styles.nearbyGrid}>
          {Array.from({ length: 4 }).map((_, idx) => (
            <div key={idx} className={styles.nearbyCard + " " + styles.skeletonCard}>
              Завантаження...
            </div>
          ))}
        </div>
      ) : (
        <div className={styles.nearbyGrid}>
          {places.slice(0, 4).map((place) => {
            const condition = place.weather[0]
            const iconUrl = condition
              ? `https://openweathermap.org/img/wn/${condition.icon}.png`
              : undefined

            return (
              <button
                key={`${place.id}-${place.name}`}
                type="button"
                className={styles.nearbyCard}
                onClick={() => onSelectCity(place.name)}
              >
                <div className={styles.nearbyTop}>
                  <span className={styles.nearbyCity}>{place.name}</span>
                  <strong className={styles.nearbyTemp}>{Math.round(place.main.temp)}°C</strong>
                </div>
                <div className={styles.nearbyBottom}>
                  {iconUrl && (
                    <img
                      src={iconUrl}
                      alt={condition?.description ?? place.name}
                      className={styles.nearbyIcon}
                    />
                  )}
                  <span className={styles.nearbyDesc}>{condition?.description ?? ""}</span>
                </div>
              </button>
            )
          })}
        </div>
      )}
    </section>
  )
}