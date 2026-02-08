import styles from "./ProductGrid.module.scss";
import { PRODUCTS } from "../../lib/products";
import { ProductCard } from "./ProductCard";

export function ProductGrid() {
    return (
        <div className={styles.grid}>
            {PRODUCTS.map((p) => (
                <ProductCard key={p.id} product={p} />
            ))}
        </div>
    );
}
