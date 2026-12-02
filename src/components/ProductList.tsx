import ProductCard from "./ProductCard";
import type { Product } from "../data/products";

type Props = {
  title: string;
  items: Product[];
  onAdd: (product: Product) => void;
};

export default function ProductList({ title, items, onAdd }: Props) {
  return (
    <section className="container">
      <div className="section-head">
        <h2 className="section-title">
          {title} <small>({items.length})</small>
        </h2>
      </div>

      {items.length === 0 ? (
        <p className="empty">Không tìm thấy sản phẩm phù hợp.</p>
      ) : (
        <div className="product-grid">
          {items.map((p) => (
            <ProductCard key={p.id} product={p} onAdd={onAdd} />
          ))}
        </div>
      )}
    </section>
  );
}