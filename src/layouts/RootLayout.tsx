import { NavLink, Outlet, useSearchParams } from "react-router"
import { CloudSun } from "lucide-react"
import { SearchCityForm } from "../components/SearchCityForm"

export function RootLayout() {
  const [searchParams, setSearchParams] = useSearchParams()
  const currentCity = searchParams.get("city")?.trim() ?? ""

  const handleSelectCity = (city: string) => {
    setSearchParams({ city })
  }

  const todayHref = currentCity ? `/?city=${encodeURIComponent(currentCity)}` : "/"
  const forecastHref = currentCity
    ? `/forecast?city=${encodeURIComponent(currentCity)}`
    : "/forecast"

  return (
    <div className="app-shell">
      <header className="app-header">
        <div className="header-inner">
          <NavLink to={todayHref} end className="brand-link">
            <CloudSun size={26} aria-hidden="true" />
            <span>My Weather</span>
          </NavLink>

          <SearchCityForm currentCity={currentCity} onSelectCity={handleSelectCity} />

          <nav className="nav-tabs" aria-label="Основна навігація">
            <NavLink
              to={todayHref}
              end
              className={({ isActive }) => `nav-tab ${isActive ? "nav-tab--active" : ""}`}
            >
              Сьогодні
            </NavLink>
            <NavLink
              to={forecastHref}
              className={({ isActive }) => `nav-tab ${isActive ? "nav-tab--active" : ""}`}
            >
              5 днів
            </NavLink>
          </nav>
        </div>
      </header>

      <main className="app-main">
        <Outlet />
      </main>
    </div>
  )
}