import { Link, useNavigate } from "react-router-dom"; // <-- Import useNavigate
import { Button } from "@/components/ui/button";
import { Heart, ShoppingCart, Star } from "lucide-react";
import { ProductType } from "@/data/products";
import { toast } from "sonner";

interface ProductCardProps {
  product: ProductType;
}

const ProductCard = ({ product }: ProductCardProps) => {
  const navigate = useNavigate(); // <-- Initialize useNavigate here
  const displayImage = product.mainImage || product.images[0];

  const handleAddToCart = () => {
    const itemToAdd = {
      id: product.id,
      productId: product.id,
      name: product.name,
      image: displayImage,
      price: product.price,
      quantity: 1,
      selectedSize: undefined,
      selectedColor: undefined,
    };

    const existingCartString = localStorage.getItem("cart");
    let cart: typeof itemToAdd[] = existingCartString ? JSON.parse(existingCartString) : [];

    const existingItemIndex = cart.findIndex(
      (item) =>
        item.productId === itemToAdd.productId &&
        item.selectedSize === undefined &&
        item.selectedColor === undefined
    );

    if (existingItemIndex > -1) {
      cart[existingItemIndex].quantity += 1;
      toast.success(`${itemToAdd.name} quantity updated in cart!`);
    } else {
      cart.push(itemToAdd);
      toast.success(`${itemToAdd.name} added to cart!`);
    }
    localStorage.setItem("cart", JSON.stringify(cart));

    navigate("/cart"); // <-- THIS LINE WILL REDIRECT TO CART PAGE AFTER ADDING
  };

  return (
    <div className="group relative overflow-hidden rounded-lg shadow-md hover:shadow-lg transition-shadow bg-card">
      {product.discount && (
        <span className="absolute top-4 left-4 bg-red-500 text-white text-xs px-2 py-1 rounded-full z-10">
          -{product.discount}%
        </span>
      )}
      {product.isNew && !product.discount && (
        <span className="absolute top-4 left-4 bg-green-500 text-white text-xs px-2 py-1 rounded-full z-10">
          New
        </span>
      )}

      <Link to={`/product/${product.id}`} className="block">
        <div className="aspect-w-1 aspect-h-1 w-full overflow-hidden">
          <img
            src={displayImage} // Image source ke liye displayImage ka use
            alt={product.name}
            className="w-full h-64 object-cover transition-transform duration-300 group-hover:scale-105"
          />
        </div>
      </Link>

      <div className="p-6 space-y-2">
        <h3 className="text-lg font-semibold text-primary">
          <Link to={`/product/${product.id}`} className="hover:text-accent transition-colors">
            {product.name}
          </Link>
        </h3>
        <div className="flex items-center space-x-2">
          <span className="text-lg font-bold text-primary">
            Rp {product.price.toLocaleString()}
          </span>
          {product.originalPrice && (
            <span className="text-sm text-muted-foreground line-through">
              Rp {product.originalPrice.toLocaleString()}
            </span>
          )}
        </div>
        <div className="flex items-center text-sm text-muted-foreground">
          <div className="flex mr-1">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                className={`h-4 w-4 ${
                  i < Math.floor(product.rating) ? "text-warm-gold fill-current" : "text-muted-foreground"
                }`}
              />
            ))}
          </div>
          ({product.reviewCount})
        </div>
      </div>

      {/* Overlay buttons for hover effect */}
      <div className="absolute inset-0 bg-black bg-opacity-40 flex items-center justify-center space-x-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
        <Button
          onClick={handleAddToCart}
          className="bg-white text-primary hover:bg-white/90"
        >
          <ShoppingCart className="h-5 w-5 mr-2" />
          Add to Cart
        </Button>
        <Button variant="ghost" size="icon" className="text-white hover:text-warm-gold">
          <Heart className="h-5 w-5" />
        </Button>
      </div>
    </div>
  );
};

export default ProductCard;