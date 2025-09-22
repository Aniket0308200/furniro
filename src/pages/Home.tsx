import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import ProductCard from "@/components/ProductCard";
import { ArrowRight, ChevronRight } from "lucide-react";
import { Link } from "react-router-dom";
import { useState } from "react";
import { allAvailableProducts, ProductType } from "@/data/products"; // Import from new data file

// Original imports for Hero and Categories
import heroImage from "@/assets/hero-furniture.jpg";
import diningImage from "@/assets/dining-category.jpg";
import livingImage from "@/assets/living-category.jpg";
import bedroomImage from "@/assets/bedroom-category.jpg";

// Images for "Room Inspiration" section
import roomInsp1_img from "@/assets/table-chair3.png";
import roomInsp2_img from "@/assets/sofa2.png";
import roomInsp3_img from "@/assets/chair3.png";

// Images for "Tips & Tricks From The Blog" section - using existing product images for variety
// Ensure these paths align with your assets folder
import blogThumb1_img from "@/assets/chair2.png";
import blogThumb2_img from "@/assets/table-chair2.png";
import blogThumb3_img from "@/assets/sofa1.png";

const Home = () => {
  const [activeRoomSlide, setActiveRoomSlide] = useState(0);

  // Use the canonical product data for featured products
  // Filter and pick specific products by their new string IDs
  const featuredProducts: ProductType[] = [
    allAvailableProducts.find(p => p.id === "syltherine-chair")!,
    allAvailableProducts.find(p => p.id === "leviosa-dining-table")!,
    allAvailableProducts.find(p => p.id === "lolito-sofa")!,
    allAvailableProducts.find(p => p.id === "respira-bar-table")!,
  ].filter(Boolean); // Filter out any undefined if IDs are not found

  const categories = [
    {
      name: "Dining",
      image: diningImage,
      link: "/shop?category=dining"
    },
    {
      name: "Living",
      image: livingImage,
      link: "/shop?category=living"
    },
    {
      name: "Bedroom",
      image: bedroomImage,
      link: "/shop?category=bedroom"
    }
  ];

  const roomInspirationImages = [
    roomInsp1_img,
    roomInsp2_img,
    roomInsp3_img
  ];

  const blogThumbnails = [
    {
      image: blogThumb1_img,
      title: "Going all-in with millennial design",
      excerpt: "Embracing modern living with timeless furniture crafted for every home."
    },
    {
      image: blogThumb2_img,
      title: "Buying the right sofa for your living room",
      excerpt: "A comprehensive guide to choosing the perfect sofa that fits your style and space."
    },
    {
      image: blogThumb3_img,
      title: "Minimalist decor ideas for a clutter-free home",
      excerpt: "Discover simple yet effective strategies to achieve a sleek, minimalist interior."
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-end bg-gradient-to-r from-background to-wood-light">
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: `url(${heroImage})` }}
        >
          <div className="absolute inset-0 bg-gradient-to-r from-background/50 to-transparent" />
        </div>

        <div className="relative z-10 max-w-2xl mx-8 lg:mx-16 p-8 lg:p-12 bg-cream/95 backdrop-blur rounded-lg shadow-strong">
          <div className="space-y-6">
            <div className="space-y-2">
              <p className="text-primary font-medium tracking-wide uppercase text-sm">
                New Arrival
              </p>
              <h1 className="text-4xl lg:text-5xl font-bold text-primary leading-tight">
                Discover Our New Collection
              </h1>
            </div>
            <p className="text-foreground/80 text-lg leading-relaxed">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut elit tellus, luctus nec ullamcorper mattis.
            </p>
            <Button
              asChild
              size="lg"
              className="bg-primary text-primary-foreground hover:bg-primary/90 px-8 py-6 text-lg font-semibold"
            >
              <Link to="/shop">
                Buy Now
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Browse The Range */}
      <section className="py-16 lg:py-24">
        <div className="container mx-auto px-4">
          <div className="text-center space-y-4 mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-primary">
              Browse The Range
            </h2>
            <p className="text-muted-foreground text-lg max-w-md mx-auto">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {categories.map((category) => (
              <Link
                key={category.name}
                to={category.link}
                className="group text-center space-y-4"
              >
                <div className="overflow-hidden rounded-lg">
                  <img
                    src={category.image}
                    alt={category.name}
                    className="w-full h-80 object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
                <h3 className="text-2xl font-semibold text-primary group-hover:text-accent transition-colors">
                  {category.name}
                </h3>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Our Products */}
      <section className="py-16 lg:py-24 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center space-y-4 mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-primary">
              Our Products
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>

          <div className="text-center mt-12">
            <Button
              asChild
              variant="outline"
              size="lg"
              className="px-8 py-6 text-lg"
            >
              <Link to="/shop">
                Show More
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Room Inspiration (IMAGES UPDATED HERE) */}
      <section className="py-16 lg:py-24 bg-wood-light/20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h2 className="text-3xl lg:text-4xl font-bold text-primary leading-tight">
                50+ Beautiful rooms inspiration
              </h2>
              <p className="text-muted-foreground text-lg leading-relaxed">
                Our designer already made a lot of beautiful prototype of rooms that inspire you
              </p>
              <Button
                asChild
                className="bg-warm-gold text-primary hover:bg-warm-gold/90"
              >
                <Link to="/inspiration">
                  Explore More
                </Link>
              </Button>
            </div>

            {/* Main Image and smaller images beside it */}
            <div className="relative flex items-center justify-center">
              {/* Large Image (using the third one for the main focus) */}
              <img
                src={roomInspirationImages[activeRoomSlide]}
                alt="Room inspiration main"
                className="w-full h-96 object-cover rounded-lg shadow-lg"
              />

              {/* Text Overlay for the main image */}
              <div className="absolute bottom-4 left-4 bg-white p-4 rounded-lg shadow-md flex flex-col items-start">
                <p className="text-gray-500">0{activeRoomSlide + 1} — Bed Room</p>
                <h3 className="text-xl font-bold text-primary">Inner Peace {activeRoomSlide + 1}</h3>
              </div>

              {/* Navigation Buttons */}
              <button
                onClick={() => setActiveRoomSlide((prev) => (prev - 1 + roomInspirationImages.length) % roomInspirationImages.length)}
                className="absolute left-0 top-1/2 -translate-y-1/2 bg-white/70 hover:bg-white rounded-full p-2 ml-2 shadow-md z-10"
              >
                <ChevronRight className="h-6 w-6 rotate-180 text-primary" />
              </button>
              <button
                onClick={() => setActiveRoomSlide((prev) => (prev + 1) % roomInspirationImages.length)}
                className="absolute right-0 top-1/2 -translate-y-1/2 bg-white/70 hover:bg-white rounded-full p-2 mr-2 shadow-md z-10"
              >
                <ChevronRight className="h-6 w-6 text-primary" />
              </button>

              {/* Pagination Dots */}
              <div className="absolute bottom-4 right-4 flex space-x-2">
                {roomInspirationImages.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setActiveRoomSlide(index)}
                    className={`h-3 w-3 rounded-full ${index === activeRoomSlide ? 'bg-primary' : 'bg-gray-400'}`}
                  ></button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Tips & Tricks Blog (IMAGES UPDATED HERE) */}
      <section className="py-16 lg:py-24">
        <div className="container mx-auto px-4">
          <div className="text-center space-y-4 mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-primary">
              Tips & Tricks From The Blog
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {blogThumbnails.map((blog, i) => (
              <Card key={i} className="overflow-hidden shadow-soft hover:shadow-medium transition-shadow">
                <img
                  src={blog.image}
                  alt={`Blog post ${i + 1}`}
                  className="w-full h-48 object-cover"
                />
                <CardContent className="p-6 space-y-3">
                  <h3 className="font-semibold text-lg">
                    {blog.title}
                  </h3>
                  <p className="text-muted-foreground text-sm">
                    {blog.excerpt}
                  </p>
                  <Button variant="link" className="p-0 h-auto text-primary">
                    Read More
                    <ChevronRight className="ml-1 h-4 w-4" />
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Furniro Instagram Section */}
      <section className="py-16 lg:py-24">
        <div className="text-center space-y-4 mb-8">
          <p className="text-muted-foreground text-lg">Share your setup with</p>
          <h2 className="text-3xl lg:text-4xl font-bold text-primary">
            #FurniroFurniture
          </h2>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-2">
          {/* Using mainImage from allAvailableProducts for these */}
          <img src={allAvailableProducts.find(p => p.id === "respira-bar-table")?.mainImage} alt="Instagram 1" className="w-full h-48 object-cover" />
          <img src={allAvailableProducts.find(p => p.id === "syltherine-chair")?.mainImage} alt="Instagram 3" className="w-full h-48 object-cover" />
          <img src={allAvailableProducts.find(p => p.id === "lolito-sofa")?.images[1]} alt="Instagram 2" className="w-full h-48 object-cover" /> {/* Using a variant image */}
          <img src={allAvailableProducts.find(p => p.id === "leviosa-dining-table")?.mainImage} alt="Instagram 5" className="w-full h-48 object-cover" />
          <img src={allAvailableProducts.find(p => p.id === "cozy-armchair")?.mainImage} alt="Instagram 4" className="w-full h-48 object-cover" />
          <img src={allAvailableProducts.find(p => p.id === "minimalist-side-table")?.mainImage} alt="Instagram 6" className="w-full h-48 object-cover" />
        </div>
      </section>
    </div>
  );
};

export default Home;