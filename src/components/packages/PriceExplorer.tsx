"use client";

import { useState } from "react";
import type { Airport, PackageHotel } from "@/data/packages";
import { formatPrice } from "@/lib/format";
import styles from "./PriceExplorer.module.css";

type PriceExplorerProps = {
  /** Identificador único para el grupo de botones de aeropuerto. */
  id: string;
  airports: Airport[];
  hotels: PackageHotel[];
};

const BOARD_LABEL: Record<PackageHotel["board"], string> = {
  SA: "Solo alojamiento",
  AD: "Alojamiento y desayuno",
};

/** Precio más bajo de la tabla, para un aeropuerto o para todos. */
function cheapest(hotels: PackageHotel[], airport?: Airport): number {
  const values = hotels.flatMap((hotel) =>
    airport ? [hotel.prices[airport]] : Object.values(hotel.prices),
  );
  return Math.min(...values.filter((value): value is number => typeof value === "number"));
}

/**
 * Elige tu aeropuerto de salida y ve los hoteles ordenados de más barato a más caro.
 * Debajo, la tabla completa para quien quiera compararlo todo.
 */
export default function PriceExplorer({ id, airports, hotels }: PriceExplorerProps) {
  // Por defecto, el aeropuerto con el precio más bajo
  const cheapestAirport = airports.reduce((best, airport) =>
    cheapest(hotels, airport) < cheapest(hotels, best) ? airport : best,
  );
  const [airport, setAirport] = useState<Airport>(cheapestAirport);

  const rows = hotels
    .map((hotel) => ({ ...hotel, price: hotel.prices[airport] }))
    .filter((hotel): hotel is typeof hotel & { price: number } => typeof hotel.price === "number")
    .sort((a, b) => a.price - b.price);

  const best = rows[0]?.price;
  const overallBest = cheapest(hotels);

  return (
    <div className={styles.explorer}>
      <fieldset className={styles.airports}>
        <legend className={styles.legend}>¿Desde dónde sales?</legend>
        <div className={styles.chips}>
          {airports.map((option) => (
            <label key={option} className={styles.chip}>
              <input
                type="radio"
                name={`aeropuerto-${id}`}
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
                {airports.map((option) => (
                  <th key={option} scope="col">
                    {option}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {hotels.map((hotel) => (
                <tr key={hotel.name}>
                  <th scope="row">{hotel.name}</th>
                  <td>
                    <abbr title={BOARD_LABEL[hotel.board]}>{hotel.board}</abbr>
                  </td>
                  {airports.map((option) => {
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
