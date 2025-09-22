import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navigation from "@/components/ui/navigation"; // Aapka Header/Navbar component
import Footer from "@/components/ui/footer";

// Existing Page Components
import Home from "./pages/Home";
import Shop from "./pages/Shop";
import Product from "./pages/Product";
import Cart from "./pages/Cart";
import Contact from "./pages/Contact";
import NotFound from "./pages/NotFound";

// Naya Page Component import karein
import AboutUs from "./pages/AboutUs";

// Naye Blog Components import karein
import BlogList from "./pages/BlogList";   // <-- Blog Listing Page Component
import SingleBlog from "./pages/SingleBlog"; // <-- Single Blog Post Page Component

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <div className="min-h-screen flex flex-col">
          <Navigation /> {/* Aapka Navigation bar (Header) */}
          <main className="flex-1">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/shop" element={<Shop />} />
              <Route path="/product/:id" element={<Product />} />
              <Route path="/cart" element={<Cart />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/about" element={<AboutUs />} /> {/* About Us Route */}

              {/* Blog Routes */}
              <Route path="/blog" element={<BlogList />} /> {/* Blog Listing Page */}
              <Route path="/blog/:slug" element={<SingleBlog />} /> {/* Single Blog Post Page */}

              {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
              <Route path="*" element={<NotFound />} />
            </Routes>
          </main>
          <Footer /> {/* Aapka Footer */}
        </div>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;