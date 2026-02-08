import styles from "./page.module.scss";
import { ProductGrid } from "../components/store/ProductGrid";

export default function HomePage() {
  return (
      <main className={styles.page}>
        <section className={styles.hero}>
          <p className={styles.kicker}>Demo website</p>
          <h1 className={styles.h1}>A tiny shop UI built for fast integration.</h1>
          <p className={styles.p}>
            This repo is intentionally simple: clean layout, product cards, and a clear place to plug in a cart later.
          </p>

          <div className={styles.badges}>
            <span className={styles.badge}>Next.js</span>
            <span className={styles.badge}>TypeScript</span>
            <span className={styles.badge}>SCSS Modules</span>
            <span className={styles.badge}>Shop UI</span>
          </div>
        </section>

        <section>
          <div className={styles.sectionHeader}>
            <h2 className={styles.h2} id="products">
              Products
            </h2>
            <p className={styles.note}>Buttons are UI-only for now. We’ll wire the cart later.</p>
          </div>

          <ProductGrid />
        </section>
      </main>
  );
}
