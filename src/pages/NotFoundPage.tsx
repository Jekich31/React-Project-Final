import { Link } from "react-router"
import { Compass } from "lucide-react"

export function NotFoundPage() {
  return (
    <section className="card not-found-city">
      <Compass size={40} className="not-found-icon" aria-hidden="true" />
      <h1>404 — Сторінку не знайдено</h1>
      <p>Такого маршруту не існує в застосунку My Weather.</p>
      <Link to="/" className="primary-btn">
        На головну
      </Link>
    </section>
  )
}