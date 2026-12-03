import { MapPinOff, RotateCcw } from "lucide-react"

interface CityNotFoundStateProps {
  query?: string
  onReset: () => void
}

export function CityNotFoundState({ query, onReset }: CityNotFoundStateProps) {
  return (
    <section className="card not-found-city" role="alert">
      <MapPinOff size={40} className="not-found-icon" aria-hidden="true" />
      <h2>Місто не знайдено</h2>
      <p>
        {query
          ? `За запитом «${query}» сервіс погоди нічого не знайшов. Перевірте правильність написання або оберіть інше місто.`
          : "Не вдалося знайти вказане місто."}
      </p>
      <button type="button" className="primary-btn" onClick={onReset}>
        <RotateCcw size={16} aria-hidden="true" />
        Повернутися до міста за замовчуванням
      </button>
    </section>
  )
}