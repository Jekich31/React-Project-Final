import type { CurrentWeatherDTO } from "../types/weather.types"

interface NearbyPlacesGridProps {
  places: CurrentWeatherDTO[]
  isLoading: boolean
  onSelectCity: (cityName: string) => void
}

export function NearbyPlacesGrid({ places, isLoading, onSelectCity }: NearbyPlacesGridProps) {
  return (
    <section className="card nearby-section" aria-label="Сусідні міста">
      <h2 className="section-title">Сусідні міста</h2>

      {isLoading && places.length === 0 ? (
        <div className="nearby-grid">
          {Array.from({ length: 4 }).map((_, idx) => (
            <div key={idx} className="nearby-card skeleton-card">
              Завантаження...
            </div>
          ))}
        </div>
      ) : (
        <div className="nearby-grid">
          {places.slice(0, 4).map((place) => {
            const condition = place.weather[0]
            const iconUrl = condition
              ? `https://openweathermap.org/img/wn/${condition.icon}.png`
              : undefined

            return (
              <button
                key={`${place.id}-${place.name}`}
                type="button"
                className="nearby-card"
                onClick={() => onSelectCity(place.name)}
              >
                <div className="nearby-top">
                  <span className="nearby-city">{place.name}</span>
                  <strong className="nearby-temp">{Math.round(place.main.temp)}°C</strong>
                </div>
                <div className="nearby-bottom">
                  {iconUrl && (
                    <img
                      src={iconUrl}
                      alt={condition?.description ?? place.name}
                      className="nearby-icon"
                    />
                  )}
                  <span className="nearby-desc">{condition?.description ?? ""}</span>
                </div>
              </button>
            )
          })}
        </div>
      )}
    </section>
  )
}