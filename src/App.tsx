import { useState } from "react";
import Header from "./components/Header";
import Banner from "./components/Banner";
import CategoryList from "./components/CategoryList";
import SearchBar from "./components/SearchBar";
import ProductList from "./components/ProductList";
import CartDrawer from "./components/CartDrawer";
import Footer from "./components/Footer";
import { products, type Product } from "./data/products";
import { filterProducts, getCategories, type SortOrder } from "./utils/product";
import {
  addToCart,
  calcTotal,
  countItems,
  removeFromCart,
  updateQuantity,
  type CartItem,
} from "./utils/cart";
import { formatPrice } from "./utils/format";
import "./App.css";

function App() {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [keyword, setKeyword] = useState("");
  const [category, setCategory] = useState("");
  const [sort, setSort] = useState<SortOrder | "">("");
  const [inStockOnly, setInStockOnly] = useState(false);

  const handleAdd = (product: Product) => {
    if (product.stock === 0) return;
    setCart((prev) => addToCart(prev, product, 1));
  };

  const handleUpdateQuantity = (productId: number, quantity: number) => {
    setCart((prev) => updateQuantity(prev, productId, quantity));
  };

  const handleRemoveItem = (productId: number) => {
    setCart((prev) => removeFromCart(prev, productId));
  };

  const handleClearCart = () => {
    setCart([]);
  };

  const handleCheckout = () => {
    if (cart.length === 0) return;
    alert(`Đặt hàng thành công! Tổng thanh toán: ${formatPrice(calcTotal(cart))}`);
    setCart([]);
    setIsCartOpen(false);
  };

  const filteredProducts = filterProducts(products, {
    keyword,
    category: category || undefined,
    sort: sort || undefined,
  }).filter((p) => (!inStockOnly ? true : p.stock > 0));

  const affordablePhones = filterProducts(filteredProducts, {
    maxPrice: 24000000,
    sort: "asc",
  });
  const iphoneList = filterProducts(filteredProducts, { category: "iPhone" });
  const lowStockProducts = filteredProducts.filter(
    (p) => p.stock >= 1 && p.stock <= 5
  );

  return (
    <>
      <div id="top" />
      <Header
        cartCount={countItems(cart)}
        onCartClick={() => setIsCartOpen(true)}
      />
      <main>
        <Banner />
        <CategoryList />
        <SearchBar
          keyword={keyword}
          category={category}
          sort={sort}
          categories={getCategories(products)}
          inStockOnly={inStockOnly}
          onKeywordChange={setKeyword}
          onCategoryChange={setCategory}
          onSortChange={setSort}
          onInStockOnlyChange={setInStockOnly}
        />
        <div id="products">
          <ProductList
            title="Sản phẩm nổi bật"
            items={filteredProducts}
            onAdd={handleAdd}
          />
          <ProductList
            title="Giá từ 24 triệu trở xuống"
            items={affordablePhones}
            onAdd={handleAdd}
          />
          <ProductList
            title="Dòng iPhone"
            items={iphoneList}
            onAdd={handleAdd}
          />
          <ProductList
            title="Sản phẩm sắp hết hàng"
            items={lowStockProducts}
            onAdd={handleAdd}
          />
        </div>
      </main>
      <div id="footer">
        <Footer />
      </div>
      <CartDrawer
        isOpen={isCartOpen}
        items={cart}
        onClose={() => setIsCartOpen(false)}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onClearCart={handleClearCart}
        onCheckout={handleCheckout}
      />
    </>
  );
}

export default App;