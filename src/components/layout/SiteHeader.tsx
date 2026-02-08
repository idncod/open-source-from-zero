import styles from "./SiteHeader.module.scss";

export function SiteHeader() {
    return (
        <header className={styles.header}>
            <div className={styles.inner}>
                <div className={styles.left}>
                    <div className={styles.logo} aria-hidden="true" />
                    <div className={styles.brand}>
                        <div className={styles.name}>Demo Shop</div>
                        <div className={styles.sub}>Minimal UI for cart integration demos</div>
                    </div>
                </div>

                <nav className={styles.nav}>
                    <a className={styles.link} href="#products">
                        Products
                    </a>
                    <a className={styles.link} href="https://www.npmjs.com/" target="_blank" rel="noreferrer">
                        npm
                    </a>
                    <button className={styles.cta} type="button" disabled aria-disabled="true">
                        Cart (soon)
                    </button>
                </nav>
            </div>
        </header>
    );
}
