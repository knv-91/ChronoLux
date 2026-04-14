import "./wishlist.css";
import { useWishlist } from "../context/WishlistContext";
import ProductCard from "../components/ProductCard/ProductCard";

export default function Wishlist() {

  const { wishlist, toggleWishlist } = useWishlist();

  return (
    <div className="wishlist-page">

      <h1>My Wishlist ❤️</h1>

      {wishlist.length === 0 ? (
        <p className="empty">No items in wishlist</p>
      ) : (
        <div className="products-grid">
          {wishlist.map(item => (
            <ProductCard key={item.id} {...item} />
          ))}
        </div>
      )}

    </div>
  );
}