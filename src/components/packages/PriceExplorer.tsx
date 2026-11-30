"use client";

import { useState } from "react";
import { BOARD_LABEL, lowestPrice, type Airport, type TravelPackage } from "@/data/packages";
import { formatPrice } from "@/lib/format";
import styles from "./PriceExplorer.module.css";

type PriceExplorerProps = {
  pkg: TravelPackage;
};

/**
 * Elige tu aeropuerto de salida y ve los hoteles ordenados de más barato a más caro.
 * Debajo, la tabla completa para quien quiera compararlo todo.
 */
export default function PriceExplorer({ pkg }: PriceExplorerProps) {
  // Por defecto, el aeropuerto con el precio más bajo
  const cheapestAirport = pkg.airports.reduce((best, airport) =>
    lowestPrice(pkg, airport) < lowestPrice(pkg, best) ? airport : best,
  );
  const [airport, setAirport] = useState<Airport>(cheapestAirport);

  const rows = pkg.hotels
    .map((hotel) => ({ ...hotel, price: hotel.prices[airport] }))
    .filter((hotel): hotel is typeof hotel & { price: number } => typeof hotel.price === "number")
    .sort((a, b) => a.price - b.price);

  const best = rows[0]?.price;
  const overallBest = lowestPrice(pkg);

  return (
    <div className={styles.explorer}>
      <fieldset className={styles.airports}>
        <legend className={styles.legend}>¿Desde dónde sales?</legend>
        <div className={styles.chips}>
          {pkg.airports.map((option) => (
            <label key={option} className={styles.chip}>
              <input
                type="radio"
                name={`aeropuerto-${pkg.slug}`}
                value={option}
                checked={airport === option}
                onChange={() => setAirport(option)}
              />
              <span>{option}</span>
            </label>
          ))}
        </div>
      </fieldset>

      <ol className={styles.list} aria-live="polite">
        {rows.map((hotel) => (
          <li key={hotel.name} className={`${styles.row} ${hotel.price === best ? styles.best : ""}`}>
            <div>
              <p className={styles.hotel}>{hotel.name}</p>
              <p className={styles.board}>{BOARD_LABEL[hotel.board]}</p>
            </div>
            <p className={styles.price}>
              {hotel.price === best && <span className={styles.tag}>Mejor precio</span>}
              {formatPrice(hotel.price)}
            </p>
          </li>
        ))}
      </ol>

      <details className={styles.details}>
        <summary>Ver la tabla completa de precios</summary>
        <div className={styles.tableWrap}>
          <table className={styles.table}>
            <caption className="sr-only">
              Precio por persona según hotel y aeropuerto de salida
            </caption>
            <thead>
              <tr>
                <th scope="col">Hotel</th>
                <th scope="col">Régimen</th>
                {pkg.airports.map((option) => (
                  <th key={option} scope="col">
                    {option}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {pkg.hotels.map((hotel) => (
                <tr key={hotel.name}>
                  <th scope="row">{hotel.name}</th>
                  <td>
                    <abbr title={BOARD_LABEL[hotel.board]}>{hotel.board}</abbr>
                  </td>
                  {pkg.airports.map((option) => {
                    const value = hotel.prices[option];
                    return (
                      <td key={option} className={value === overallBest ? styles.cellBest : ""}>
                        {value ? formatPrice(value) : "–"}
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className={styles.legendNote}>SA: solo alojamiento. AD: alojamiento y desayuno.</p>
      </details>
    </div>
  );
}
