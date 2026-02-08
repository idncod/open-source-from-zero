import type { Product } from "../../types/product";
import styles from "./ProductCard.module.scss";
import { formatMoneyGBP } from "../../lib/format";

export function ProductCard({ product }: { product: Product }) {
    return (
        <article className={styles.card}>
            <div className={styles.top}>
                <div className={styles.emoji} aria-hidden="true">
                    {product.emoji}
                </div>
                <div className={styles.tag}>{product.tag}</div>
            </div>

            <div className={styles.name}>{product.name}</div>

            <div className={styles.bottom}>
                <div className={styles.price}>{formatMoneyGBP(product.price)}</div>
                <button className={styles.button} type="button">
                    Add to cart
                </button>
            </div>
        </article>
    );
}
