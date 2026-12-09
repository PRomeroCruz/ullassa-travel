import styles from "./FactsBar.module.css";

type Fact = {
  label: string;
  value: string;
};

/** Barra de datos clave que se monta sobre la parte baja de la cabecera (fechas, duración, precio…). */
export default function FactsBar({ facts }: { facts: Fact[] }) {
  return (
    <div className="container">
      <dl className={styles.facts}>
        {facts.map((fact) => (
          <div key={fact.label} className={styles.fact}>
            <dt>{fact.label}</dt>
            <dd>{fact.value}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
