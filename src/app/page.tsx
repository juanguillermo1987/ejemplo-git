import styles from "./page.module.css";

const comandos = [
  { comando: "git init", descripcion: "Crea un repositorio nuevo en tu carpeta." },
  { comando: "git status", descripcion: "Muestra qué archivos cambiaron." },
  { comando: "git add .", descripcion: "Prepara los cambios para guardarlos." },
  { comando: 'git commit -m "mensaje"', descripcion: "Guarda los cambios en el historial." },
  { comando: "git push", descripcion: "Sube tus commits a GitHub." },
];

const pasos = [
  "Haces cambios en tus archivos.",
  "Los preparas con git add.",
  "Los guardas con git commit.",
  "Los subes a GitHub con git push.",
];

export default function Home() {
  return (
    <div className={styles.page}>
      <header className={styles.hero}>
        <p className={styles.etiqueta}>Guía para principiantes</p>
        <h1>Git y GitHub, explicados sin complicaciones</h1>
        <p className={styles.lead}>
          Git guarda la historia de tu proyecto. GitHub es el lugar en internet
          donde esa historia se comparte y se respalda.
        </p>
      </header>

      <main className={styles.main}>
        <section className={styles.cards} aria-label="Qué son Git y GitHub">
          <article className={styles.card}>
            <h2>¿Qué es Git?</h2>
            <p>
              Git es un sistema de control de versiones que funciona en tu
              computador. Registra cada cambio que haces en tus archivos, para
              que puedas volver atrás, comparar versiones o probar ideas sin
              miedo a romper nada.
            </p>
            <ul>
              <li>Funciona sin internet.</li>
              <li>Guarda el historial en commits.</li>
              <li>Permite trabajar en ramas separadas.</li>
            </ul>
          </article>

          <article className={styles.card}>
            <h2>¿Qué es GitHub?</h2>
            <p>
              GitHub es un servicio web que aloja repositorios de Git. Sirve
              como copia de seguridad en la nube y como punto de encuentro para
              trabajar con otras personas.
            </p>
            <ul>
              <li>Respalda tu código en línea.</li>
              <li>Facilita colaborar con otros.</li>
              <li>Permite revisar cambios con pull requests.</li>
            </ul>
          </article>
        </section>

        <section className={styles.section}>
          <h2>La diferencia, en una frase</h2>
          <p className={styles.callout}>
            <strong>Git</strong> es la herramienta; <strong>GitHub</strong> es
            el sitio donde guardas y compartes lo que haces con ella. Es como
            la diferencia entre un procesador de texto y un servicio para
            compartir documentos.
          </p>
        </section>

        <section className={styles.section}>
          <h2>Cómo se usan juntos</h2>
          <ol className={styles.steps}>
            {pasos.map((paso) => (
              <li key={paso}>{paso}</li>
            ))}
          </ol>
        </section>

        <section className={styles.section}>
          <h2>Comandos básicos</h2>
          <dl className={styles.commands}>
            {comandos.map(({ comando, descripcion }) => (
              <div key={comando} className={styles.command}>
                <dt>
                  <code>{comando}</code>
                </dt>
                <dd>{descripcion}</dd>
              </div>
            ))}
          </dl>
        </section>
      </main>

      <footer className={styles.footer}>
        Proyecto de práctica para aprender Git, GitHub y Claude Code.
      </footer>
    </div>
  );
}
