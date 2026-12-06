import { useEffect, useMemo, useState } from "react";
import AnnouncementBar from "./components/layout/AnnouncementBar";
import BenefitsStrip from "./components/layout/BenefitsStrip";
import CategoryFeature from "./components/layout/CategoryFeature";
import Footer from "./components/layout/Footer";
import HeroSection from "./components/layout/HeroSection";
import Navbar from "./components/layout/Navbar";
import Newsletter from "./components/layout/Newsletter";
import CartDrawer from "./components/cart/CartDrawer";
import CheckoutModal from "./components/cart/CheckoutModal";
import ProductSection from "./components/products/ProductSection";
import {
  CATEGORIES,
  FREE_SHIPPING_THRESHOLD,
  INITIAL_PRODUCTS,
  SHIPPING_FEE,
} from "./data/products";
import { readSavedValue } from "./utils/storage";

export default function App() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState("featured");
  const [maxPrice, setMaxPrice] = useState("any");
  const [minRating, setMinRating] = useState("any");
  const [showFavorites, setShowFavorites] = useState(false);
  const [cart, setCart] = useState(() =>
    readSavedValue(
      "emart-cart",
      [],
      (value) =>
        Array.isArray(value) &&
        value.every((item) => item?.id && item?.qty > 0),
    ),
  );
  const [favorites, setFavorites] = useState(() =>
    readSavedValue(
      "emart-favorites",
      [],
      (value) => Array.isArray(value) && value.every(Number.isInteger),
    ),
  );
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [orderPlaced, setOrderPlaced] = useState(false);
  const [isDark, setIsDark] = useState(
    () => localStorage.getItem("theme") === "dark",
  );

  useEffect(() => {
    document.documentElement.classList.toggle("dark", isDark);
    document.documentElement.style.colorScheme = isDark ? "dark" : "light";
    localStorage.setItem("theme", isDark ? "dark" : "light");
  }, [isDark]);

  useEffect(() => {
    localStorage.setItem("emart-cart", JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem("emart-favorites", JSON.stringify(favorites));
  }, [favorites]);

  useEffect(() => {
    if (!isCartOpen && !checkoutOpen) return undefined;
    function closeOnEscape(event) {
      if (event.key === "Escape") {
        setIsCartOpen(false);
        setCheckoutOpen(false);
      }
    }
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [isCartOpen, checkoutOpen]);

  const filteredProducts = useMemo(() => {
    const normalizedQuery = searchQuery.trim().toLowerCase();
    const visibleProducts = INITIAL_PRODUCTS.filter((product) => {
      const matchesCategory =
        selectedCategory === "All" || product.category === selectedCategory;
      const matchesSearch =
        !normalizedQuery ||
        `${product.name} ${product.description} ${product.category}`
          .toLowerCase()
          .includes(normalizedQuery);
      const matchesPrice =
        maxPrice === "any" || product.price <= Number(maxPrice);
      const matchesRating =
        minRating === "any" || product.rating >= Number(minRating);
      const matchesFavorites =
        !showFavorites || favorites.includes(product.id);
      return (
        matchesCategory &&
        matchesSearch &&
        matchesPrice &&
        matchesRating &&
        matchesFavorites
      );
    });

    return [...visibleProducts].sort((a, b) => {
      if (sortBy === "price-low") return a.price - b.price;
      if (sortBy === "price-high") return b.price - a.price;
      if (sortBy === "rating") return b.rating - a.rating;
      return 0;
    });
  }, [
    favorites,
    maxPrice,
    minRating,
    searchQuery,
    selectedCategory,
    showFavorites,
    sortBy,
  ]);

  const totalItems = useMemo(
    () => cart.reduce((sum, item) => sum + item.qty, 0),
    [cart],
  );
  const subtotal = useMemo(
    () => cart.reduce((sum, item) => sum + item.price * item.qty, 0),
    [cart],
  );
  const shipping =
    subtotal === 0 || subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : SHIPPING_FEE;
  const remainingForFreeShipping = Math.max(
    FREE_SHIPPING_THRESHOLD - subtotal,
    0,
  );

  function addToCart(product) {
    setOrderPlaced(false);
    setCart((currentCart) => {
      const existing = currentCart.find((item) => item.id === product.id);
      if (existing) {
        return currentCart.map((item) =>
          item.id === product.id ? { ...item, qty: item.qty + 1 } : item,
        );
      }
      return [...currentCart, { ...product, qty: 1 }];
    });
  }

  function updateQuantity(id, delta) {
    setCart((currentCart) =>
      currentCart
        .map((item) =>
          item.id === id ? { ...item, qty: item.qty + delta } : item,
        )
        .filter((item) => item.qty > 0),
    );
  }

  function toggleFavorite(id) {
    setFavorites((currentFavorites) =>
      currentFavorites.includes(id)
        ? currentFavorites.filter((favoriteId) => favoriteId !== id)
        : [...currentFavorites, id],
    );
  }

  function resetFilters() {
    setSelectedCategory("All");
    setSearchQuery("");
    setMaxPrice("any");
    setMinRating("any");
    setShowFavorites(false);
  }

  function selectCategory(category) {
    setSelectedCategory(category);
    setShowFavorites(false);
  }

  function handleCheckoutSubmit(event) {
    event.preventDefault();
    setOrderPlaced(true);
    setCart([]);
  }

  function scrollToProducts() {
    document.getElementById("products")?.scrollIntoView({ behavior: "smooth" });
  }

  return (
    <div className="storefront">
      <AnnouncementBar />
      <Navbar
        selectedCategory={selectedCategory}
        onSelectCategory={selectCategory}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        showFavorites={showFavorites}
        onToggleFavorites={() =>
          setShowFavorites((current) => !current)
        }
        favoritesCount={favorites.length}
        isDark={isDark}
        onToggleTheme={() => setIsDark((current) => !current)}
        cartCount={totalItems}
        onOpenCart={() => setIsCartOpen(true)}
        onResetFilters={resetFilters}
        onScrollToProducts={scrollToProducts}
      />

      <main id="top">
        <HeroSection onExplore={scrollToProducts} />
        <BenefitsStrip />
        <CategoryFeature
          products={INITIAL_PRODUCTS}
          onSelectCategory={(category) => {
            selectCategory(category);
            scrollToProducts();
          }}
          onBrowse={scrollToProducts}
        />
        <ProductSection
          selectedCategory={selectedCategory}
          setSelectedCategory={setSelectedCategory}
          showFavorites={showFavorites}
          setShowFavorites={setShowFavorites}
          filteredProducts={filteredProducts}
          sortBy={sortBy}
          setSortBy={setSortBy}
          maxPrice={maxPrice}
          setMaxPrice={setMaxPrice}
          minRating={minRating}
          setMinRating={setMinRating}
          favorites={favorites}
          onAddToCart={addToCart}
          onToggleFavorite={toggleFavorite}
          onResetFilters={resetFilters}
        />
        <Newsletter />
      </main>

      <Footer />

      {isCartOpen && (
        <CartDrawer
          cart={cart}
          totalItems={totalItems}
          subtotal={subtotal}
          shipping={shipping}
          remainingForFreeShipping={remainingForFreeShipping}
          onClose={() => setIsCartOpen(false)}
          onUpdateQuantity={updateQuantity}
          onCheckout={() => {
            setIsCartOpen(false);
            setCheckoutOpen(true);
          }}
        />
      )}

      {checkoutOpen && (
        <CheckoutModal
          orderPlaced={orderPlaced}
          total={subtotal + shipping}
          onClose={() => setCheckoutOpen(false)}
          onSubmit={handleCheckoutSubmit}
          onReturnToShopping={() => {
            setCheckoutOpen(false);
            setOrderPlaced(false);
          }}
        />
      )}
    </div>
  );
}
