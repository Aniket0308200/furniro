import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import ProductCard from "@/components/ProductCard"; // Agar aap ProductCard use kar rahe hain
import { Minus, Plus, Heart, BarChart3, Share2, Star } from "lucide-react";
import { toast } from 'sonner';
import { allAvailableProducts, ProductType } from "@/data/products"; // Import from new data file

const Product = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [quantity, setQuantity] = useState(1);
  const [selectedSize, setSelectedSize] = useState<string>(""); // Explicitly set type
  const [selectedColor, setSelectedColor] = useState<string>(""); // Explicitly set type
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);

  // Find the product based on the ID from URL parameters
  const product = allAvailableProducts.find(p => p.id === id);

  // If product not found, show a generic message or redirect
  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="text-center p-8 bg-card rounded-lg shadow-lg">
          <h2 className="text-3xl font-bold text-primary mb-4">Product Not Found</h2>
          <p className="text-muted-foreground mb-6">The product you are looking for does not exist or the URL is incorrect.</p>
          <Button onClick={() => navigate('/shop')}>Go to Shop</Button>
        </div>
      </div>
    );
  }

  // Effect to reset selected size/color and image when product changes (e.g., navigating from related product)
  useEffect(() => {
    setSelectedSize(product.sizes && product.sizes.length > 0 ? product.sizes[0] : "");
    setSelectedColor(product.colors && product.colors.length > 0 ? product.colors[0] : "");
    setSelectedImageIndex(0);
    setQuantity(1);
  }, [product]);


  // Related products: filter out the current product and take a few others
  const relatedProducts = allAvailableProducts
    .filter(p => p.id !== product.id && p.category === product.category) // Same category, different product
    .slice(0, 4) // Take up to 4 related products
    .map(p => ({
      ...p,
      image: p.mainImage || p.images[0] // Ensure ProductCard gets a single image prop
    }));

  // If there aren't enough related products from the same category, fill with others
  if (relatedProducts.length < 4) {
    const remainingNeeded = 4 - relatedProducts.length;
    const additionalProducts = allAvailableProducts
      .filter(p => p.id !== product.id && !relatedProducts.some(rp => rp.id === p.id))
      .slice(0, remainingNeeded)
      .map(p => ({
        ...p,
        image: p.mainImage || p.images[0]
      }));
    relatedProducts.push(...additionalProducts);
  }

  const updateQuantity = (delta: number) => {
    setQuantity(Math.max(1, quantity + delta));
  };

  const handleAddToCart = () => {
    if (product.sizes && product.sizes.length > 0 && !selectedSize) {
      toast.error("Please select a size.");
      return;
    }
    if (product.colors && product.colors.length > 0 && !selectedColor) {
      toast.error("Please select a color.");
      return;
    }

    // Construct a UNIQUE ID for the cart item, including variants if selected
    // Yeh ID cart item ke liye unique entry banayega
    const itemCartId = product.id +
                       (selectedSize ? `-${selectedSize}` : '') +
                       (selectedColor ? `-${selectedColor}` : '');

    const itemToAdd = {
      id: itemCartId, // Use the unique itemCartId here
      productId: product.id, // Base product ID
      name: product.name + (selectedSize ? ` (${selectedSize})` : '') + (selectedColor ? ` (${selectedColor})` : ''),
      image: product.images[selectedImageIndex],
      price: product.price,
      quantity: quantity,
      selectedSize: selectedSize || undefined, // Store as undefined if not selected
      selectedColor: selectedColor || undefined, // Store as undefined if not selected
    };

    const existingCartString = localStorage.getItem("cart");
    let cart: typeof itemToAdd[] = existingCartString ? JSON.parse(existingCartString) : [];

    // Check if an item with the EXACT same product ID, size, and color already exists
    // Comparison should be strict for selectedSize and selectedColor as well
    const existingItemIndex = cart.findIndex(
      (item) =>
        item.productId === itemToAdd.productId &&
        item.selectedSize === itemToAdd.selectedSize && // Strict match
        item.selectedColor === itemToAdd.selectedColor    // Strict match
    );

    if (existingItemIndex > -1) {
      cart[existingItemIndex].quantity += itemToAdd.quantity;
      toast.success(`${itemToAdd.name} quantity updated in cart!`);
    } else {
      cart.push(itemToAdd);
      toast.success(`${itemToAdd.name} added to cart!`);
    }

    localStorage.setItem("cart", JSON.stringify(cart));
    navigate("/cart");
  };

  return (
    <div className="min-h-screen">
      {/* Breadcrumb */}
      <div className="border-b border-border py-4">
        <div className="container mx-auto px-4">
          <div className="flex items-center space-x-2 text-sm text-muted-foreground">
            <span>Home</span>
            <span>›</span>
            <span>Shop</span>
            <span>›</span>
            <span className="text-foreground">{product.name}</span>
          </div>
        </div>
      </div>

      {/* Product Details */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Product Images */}
            <div className="space-y-4">
              <div className="aspect-square overflow-hidden rounded-lg bg-muted">
                <img
                  src={product.images[selectedImageIndex]}
                  alt={product.name}
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="grid grid-cols-4 gap-4">
                {product.images.map((image, index) => (
                  <button
                    key={index}
                    onClick={() => setSelectedImageIndex(index)}
                    className={`aspect-square overflow-hidden rounded-lg border-2 transition-colors ${
                      selectedImageIndex === index ? "border-primary" : "border-transparent"
                    }`}
                  >
                    <img
                      src={image}
                      alt={`${product.name} ${index + 1}`}
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
            </div>

            {/* Product Info */}
            <div className="space-y-6">
              <div>
                <h1 className="text-3xl lg:text-4xl font-bold text-primary mb-4">
                  {product.name}
                </h1>
                <div className="flex items-center space-x-4 mb-4">
                  <span className="text-2xl font-semibold text-muted-foreground">
                    Rp {product.price.toLocaleString()}
                  </span>
                  {product.originalPrice && (
                    <span className="text-lg text-muted-foreground line-through">
                      Rp {product.originalPrice.toLocaleString()}
                    </span>
                  )}
                </div>

                {/* Rating */}
                <div className="flex items-center space-x-4 mb-6">
                  <div className="flex items-center">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`h-5 w-5 ${
                          i < Math.floor(product.rating)
                            ? "text-warm-gold fill-current"
                            : "text-muted-foreground"
                        }`}
                      />
                    ))}
                  </div>
                  <span className="text-sm text-muted-foreground">
                    {product.reviewCount} Customer Reviews
                  </span>
                </div>
              </div>

              <p className="text-muted-foreground leading-relaxed">
                {product.description}
              </p>

              {/* Size Selection */}
              {product.sizes && product.sizes.length > 0 && (
                <div className="space-y-3">
                  <h3 className="font-semibold text-muted-foreground text-sm">Size</h3>
                  <div className="flex space-x-3">
                    {product.sizes.map((size) => (
                      <Button
                        key={size}
                        variant={selectedSize === size ? "default" : "outline"}
                        size="sm"
                        className="w-12 h-12"
                        onClick={() => setSelectedSize(size)}
                      >
                        {size}
                      </Button>
                    ))}
                  </div>
                </div>
              )}

              {/* Color Selection */}
              {product.colors && product.colors.length > 0 && (
                <div className="space-y-3">
                  <h3 className="font-semibold text-muted-foreground text-sm">Color</h3>
                  <div className="flex space-x-3">
                    {product.colors.map((color) => (
                      <Button
                        key={color}
                        variant={selectedColor === color ? "default" : "outline"}
                        size="sm"
                        className="px-4"
                        onClick={() => setSelectedColor(color)}
                      >
                        {color}
                      </Button>
                    ))}
                  </div>
                </div>
              )}

              {/* Quantity and Add to Cart */}
              <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4">
                <div className="flex items-center border border-border rounded-md">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => updateQuantity(-1)}
                    className="px-3"
                  >
                    <Minus className="h-4 w-4" />
                  </Button>
                  <span className="px-4 py-2 min-w-[3rem] text-center">{quantity}</span>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => updateQuantity(1)}
                    className="px-3"
                  >
                    <Plus className="h-4 w-4" />
                  </Button>
                </div>

                <Button size="lg" className="flex-1" onClick={handleAddToCart}>
                  Add To Cart
                </Button>

                <Button variant="outline" size="lg">
                  <BarChart3 className="h-5 w-5 mr-2" />
                  Compare
                </Button>
              </div>

              {/* Action Buttons */}
              <div className="flex space-x-6 pt-4 border-t border-border">
                <button className="flex items-center space-x-2 text-muted-foreground hover:text-primary transition-colors">
                  <Share2 className="h-5 w-5" />
                  <span>Share</span>
                </button>
                <button className="flex items-center space-x-2 text-muted-foreground hover:text-primary transition-colors">
                  <Heart className="h-5 w-5" />
                  <span>Add to Wishlist</span>
                </button>
              </div>

              {/* Product Details */}
              <div className="pt-4 border-t border-border space-y-2 text-sm">
                <div className="flex">
                  <span className="text-muted-foreground w-20">SKU</span>
                  <span>: {product.sku}</span>
                </div>
                <div className="flex">
                  <span className="text-muted-foreground w-20">Category</span>
                  <span>: {product.category}</span>
                </div>
                <div className="flex">
                  <span className="text-muted-foreground w-20">Tags</span>
                  <span>: {product.tags.join(", ")}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Product Information Tabs */}
      <section className="py-16 border-t border-border">
        <div className="container mx-auto px-4">
          <Tabs defaultValue="description" className="w-full">
            <TabsList className="grid w-full grid-cols-3 max-w-md mx-auto">
              <TabsTrigger value="description">Description</TabsTrigger>
              <TabsTrigger value="additional">Additional Information</TabsTrigger>
              <TabsTrigger value="reviews">Reviews ({product.reviewCount})</TabsTrigger>
            </TabsList>

            <div className="mt-8">
              <TabsContent value="description" className="space-y-4">
                <p className="text-muted-foreground leading-relaxed">
                  Embodying the raw, wayward spirit of rock 'n' roll, the Kilburn portable active stereo speaker takes the unmistakable look and sound of Marshall, unplugs the chords, and takes the show on the road.
                </p>
                <p className="text-muted-foreground leading-relaxed">
                  Weighing in under 7 pounds, the Kilburn is a lightweight piece of vintage styled engineering. Setting the bar as one of the loudest speakers in its class, the Kilburn is a compact, stout-hearted hero with a well-balanced audio which boasts a clear midrange and extended highs for a sound that is both articulate and pronounced.
                </p>
              </TabsContent>

              <TabsContent value="additional" className="space-y-4">
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Weight</span>
                      <span>25kg</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Dimensions</span>
                      <span>100 x 75 x 50cm</span>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Material</span>
                      <span>Wood, Fabric</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Warranty</span>
                      <span>2 Years</span>
                    </div>
                  </div>
                </div>
              </TabsContent>

              <TabsContent value="reviews" className="space-y-4">
                <div className="text-center text-muted-foreground">
                  No reviews yet. Be the first to review this product!
                </div>
              </TabsContent>
            </div>
          </Tabs>
        </div>
      </section>

      {/* Related Products */}
      <section className="py-16 border-t border-border">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-primary text-center mb-16">
            Related Products
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {relatedProducts.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Product;