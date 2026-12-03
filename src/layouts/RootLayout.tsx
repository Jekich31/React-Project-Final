import { NavLink, Outlet, useSearchParams } from "react-router"
import { CloudSun } from "lucide-react"
import { SearchCityForm } from "../components/SearchCityForm"
import styles from "./RootLayout.module.css"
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
    <div className={styles.appShell}>
      <header className={styles.appHeader}>
        <div className={styles.headerInner}>
          <NavLink to={todayHref} end className={styles.brandLink}>
            <CloudSun size={26} aria-hidden="true" />
            <span>My Weather</span>
          </NavLink>

          <SearchCityForm currentCity={currentCity} onSelectCity={handleSelectCity} />

          <nav className={styles.navTabs} aria-label="Основна навігація">
            <NavLink
              to={todayHref}
              end
              className={({ isActive }) => `${styles.navTab} ${isActive ? styles.navTabActive : ""}`}
            >
              Сьогодні
            </NavLink>
            <NavLink
              to={forecastHref}
              className={({ isActive }) => `${styles.navTab} ${isActive ? styles.navTabActive : ""}`}
            >
              5 днів
            </NavLink>
          </nav>
        </div>
      </header>

      <main className={styles.appMain}>
        <Outlet />
      </main>
    </div>
  )
}