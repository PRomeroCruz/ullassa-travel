"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, type PointerEvent } from "react";
import { mainNav, site } from "@/data/site";
import { trips } from "@/data/trips";
import { formatDateRange } from "@/lib/format";
import Logo from "./Logo";
import styles from "./Header.module.css";

const DESKTOP_QUERY = "(min-width: 60rem)";

export default function Header() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [tripsOpen, setTripsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const tripsRef = useRef<HTMLLIElement>(null);

  // Fondo sólido al hacer scroll
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    // Comprobación inicial por si la página se recarga a mitad de scroll
    const frame = requestAnimationFrame(onScroll);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  // Bloquear el scroll de la página con el menú móvil abierto
  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  // Cerrar con Escape o al hacer clic fuera del desplegable
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
        setTripsOpen(false);
      }
    };
    const onPointerDown = (event: MouseEvent) => {
      if (tripsRef.current && !tripsRef.current.contains(event.target as Node)) {
        setTripsOpen(false);
      }
    };
    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("mousedown", onPointerDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("mousedown", onPointerDown);
    };
  }, []);

  const closeAll = () => {
    setMenuOpen(false);
    setTripsOpen(false);
  };

  // En escritorio con ratón, el desplegable se abre al pasar por encima
  const hoverTrips = (open: boolean) => (event: PointerEvent) => {
    if (event.pointerType === "mouse" && window.matchMedia(DESKTOP_QUERY).matches) {
      setTripsOpen(open);
    }
  };

  const isActive = (href: string) => pathname === href || pathname.startsWith(`${href}/`);

  // En páginas con foto a pantalla completa (portada y fichas de viaje), la cabecera
  // va transparente y en blanco sobre la foto hasta hacer scroll
  const hasPhotoHero =
    pathname === "/" ||
    pathname === "/viajes-a-medida" ||
    /^\/viajes-(de-autor|por-libre)\/[^/]+$/.test(pathname);
  const overHero = hasPhotoHero && !scrolled && !menuOpen;
  const headerClass = [
    styles.header,
    scrolled ? styles.solid : "",
    menuOpen ? styles.menuOpen : "",
    overHero ? styles.overHero : "",
  ].join(" ");

  return (
    <header className={headerClass}>
      <div className={`container ${styles.inner}`}>
        <Link href="/" className={styles.brand} onClick={closeAll} aria-label={`${site.name}, inicio`}>
          <Logo light={overHero} alt="" />
        </Link>

        <button
          type="button"
          className={`${styles.toggle} ${menuOpen ? styles.toggleOpen : ""}`}
          aria-expanded={menuOpen}
          aria-controls="menu-principal"
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span className={styles.toggleLines} aria-hidden="true" />
          <span className="sr-only">{menuOpen ? "Cerrar menú" : "Abrir menú"}</span>
        </button>

        <nav
          id="menu-principal"
          className={`${styles.nav} ${menuOpen ? styles.navOpen : ""}`}
          aria-label="Principal"
        >
          <ul className={styles.list}>
            <li
              ref={tripsRef}
              className={styles.dropdown}
              onPointerEnter={hoverTrips(true)}
              onPointerLeave={hoverTrips(false)}
            >
              <button
                type="button"
                className={`${styles.link} ${isActive("/viajes-de-autor") ? styles.active : ""}`}
                aria-expanded={tripsOpen}
                aria-controls="submenu-viajes"
                onClick={() => setTripsOpen((open) => !open)}
              >
                Viajes de autor
                <svg className={styles.chevron} viewBox="0 0 12 12" aria-hidden="true">
                  <path d="M2.5 4.5 6 8l3.5-3.5" />
                </svg>
              </button>

              <div
                id="submenu-viajes"
                className={`${styles.submenu} ${tripsOpen ? styles.submenuOpen : ""}`}
              >
                <p className={styles.submenuTitle}>Próximas salidas</p>
                <ul className={styles.trips}>
                  {trips.map((trip) => (
                    <li key={trip.slug}>
                      <Link
                        href={`/viajes-de-autor/${trip.slug}`}
                        className={styles.trip}
                        onClick={closeAll}
                      >
                        <span className={styles.tripName}>{trip.destination}</span>
                        <span className={styles.tripDates}>
                          {formatDateRange(trip.startDate, trip.endDate)}
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
                <Link href="/viajes-de-autor" className={styles.allTrips} onClick={closeAll}>
                  Ver todos los viajes
                </Link>
              </div>
            </li>

            {mainNav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className={`${styles.link} ${isActive(item.href) ? styles.active : ""}`}
                  aria-current={isActive(item.href) ? "page" : undefined}
                  onClick={closeAll}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>

          <Link href="/contacto" className={styles.cta} onClick={closeAll}>
            Contactar
          </Link>
        </nav>
      </div>
    </header>
  );
}
