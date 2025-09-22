import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Trash2 } from "lucide-react";
import { Link } from "react-router-dom";
import { toast } from 'sonner'; // Ensure 'sonner' is installed or remove this line

interface CartItem {
  id: string; // Unique ID (productId + variant, or just productId if no variant)
  productId: string; // Original product ID
  name: string;
  image: string;
  price: number;
  quantity: number;
  selectedSize?: string | undefined; // Make it string or undefined
  selectedColor?: string | undefined; // Make it string or undefined
}

const Cart = () => {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);

  // Load cart items from localStorage on component mount
  useEffect(() => {
    const existingCartString = localStorage.getItem("cart");
    if (existingCartString) {
      setCartItems(JSON.parse(existingCartString));
    }
  }, []);

  // Save cart items to localStorage whenever cartItems state changes
  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cartItems));
  }, [cartItems]);


  const updateQuantity = (id: string, newQuantity: number) => {
    if (newQuantity <= 0) {
      removeItem(id); // Remove item if quantity becomes 0 or less
      toast.info("Item removed from cart.");
      return;
    }
    setCartItems(items => {
      const updatedItems = items.map(item =>
        item.id === id ? { ...item, quantity: newQuantity } : item
      );
      toast.success("Cart quantity updated!");
      return updatedItems;
    });
  };

  const removeItem = (id: string) => {
    setCartItems(items => {
      const updatedItems = items.filter(item => item.id !== id);
      toast.success("Item removed from cart!");
      return updatedItems;
    });
  };

  const subtotal = cartItems.reduce((total, item) => total + (item.price * item.quantity), 0);
  const tax = subtotal * 0.1; // 10% tax
  const total = subtotal + tax;

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-wood-light/30 py-24">
        <div className="absolute inset-0 bg-gradient-elegant" />
        <div className="relative container mx-auto px-4 text-center">
          <h1 className="text-4xl lg:text-5xl font-bold text-primary mb-4">Cart</h1>
          <div className="flex items-center justify-center space-x-2 text-muted-foreground">
            <span>Home</span>
            <span>›</span>
            <span className="text-primary">Cart</span>
          </div>
        </div>
      </section>

      {/* Cart Content */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          {cartItems.length === 0 ? (
            <div className="text-center py-16">
              <h2 className="text-2xl font-semibold mb-4">Your cart is empty</h2>
              <p className="text-muted-foreground mb-8">Looks like you haven't added any items to your cart yet.</p>
              <Button asChild size="lg">
                <Link to="/shop">Continue Shopping</Link>
              </Button>
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
              {/* Cart Items */}
              <div className="lg:col-span-2 space-y-6">
                <Card className="shadow-soft">
                  <CardContent className="p-0">
                    {/* Header */}
                    <div className="hidden md:grid grid-cols-4 gap-4 p-6 border-b border-border bg-wood-light/10">
                      <div className="col-span-2 font-semibold">Product</div>
                      <div className="text-center font-semibold">Quantity</div>
                      <div className="text-center font-semibold">Subtotal</div>
                    </div>

                    {/* Cart Items */}
                    <div className="divide-y divide-border">
                      {cartItems.map((item) => (
                        <div key={item.id} className="grid grid-cols-1 md:grid-cols-4 gap-4 p-6 items-center">
                          {/* Product Info */}
                          <div className="col-span-2 flex items-center space-x-4">
                            <img
                              src={item.image}
                              alt={item.name}
                              className="w-20 h-20 rounded-lg object-cover bg-wood-light"
                            />
                            <div>
                              <h3 className="font-semibold">{item.name}</h3>
                              <p className="text-muted-foreground">
                                Rp {item.price.toLocaleString()}
                              </p>
                            </div>
                          </div>

                          {/* Quantity (responsive) */}
                          <div className="flex items-center justify-between md:justify-center mt-4 md:mt-0">
                            <span className="md:hidden text-sm text-muted-foreground">Quantity:</span>
                            <Input
                              type="number"
                              value={item.quantity}
                              onChange={(e) => updateQuantity(item.id, parseInt(e.target.value) || 1)}
                              className="w-20 text-center"
                              min="1"
                            />
                          </div>

                          {/* Subtotal & Remove (responsive) */}
                          <div className="flex items-center justify-between mt-4 md:mt-0">
                            <span className="md:hidden text-sm text-muted-foreground">Subtotal:</span>
                            <span className="font-semibold">
                              Rp {(item.price * item.quantity).toLocaleString()}
                            </span>
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => removeItem(item.id)}
                              className="text-destructive hover:text-destructive"
                            >
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                {/* Continue Shopping */}
                <div className="flex justify-between items-center mt-6">
                  <Button variant="outline" asChild>
                    <Link to="/shop">Continue Shopping</Link>
                  </Button>
                </div>
              </div>

              {/* Cart Totals */}
              <div>
                <Card className="shadow-soft bg-wood-light/30">
                  <CardContent className="p-8 space-y-6">
                    <h2 className="text-2xl font-bold text-primary text-center">
                      Cart Totals
                    </h2>

                    <div className="space-y-4">
                      <div className="flex justify-between">
                        <span>Subtotal</span>
                        <span className="text-muted-foreground">
                          Rp {subtotal.toLocaleString()}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span>Tax (10%)</span>
                        <span className="text-muted-foreground">
                          Rp {tax.toLocaleString()}
                        </span>
                      </div>
                      <hr className="border-border" />
                      <div className="flex justify-between text-xl font-semibold">
                        <span>Total</span>
                        <span className="text-warm-gold">
                          Rp {total.toLocaleString()}
                        </span>
                      </div>
                    </div>

                    <Button 
                      asChild 
                      className="w-full h-12 text-lg bg-primary text-primary-foreground hover:bg-primary/90"
                    >
                      <Link to="/checkout">
                        Check Out
                      </Link>
                    </Button>
                  </CardContent>
                </Card>

                {/* Coupon */}
                <Card className="shadow-soft mt-6">
                  <CardContent className="p-6 space-y-4">
                    <h3 className="font-semibold">Coupon Code</h3>
                    <div className="flex space-x-2">
                      <Input placeholder="Enter coupon code" />
                      <Button variant="outline">Apply</Button>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

export default Cart;