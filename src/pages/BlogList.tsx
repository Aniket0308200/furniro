// src/pages/BlogList.tsx
import React from 'react';
import { Link } from 'react-router-dom';
import './BlogList.css';

// Import images from src/assets (for blog posts, not for hero section anymore)
import blogImage1 from '@/assets/table-chair1.png'; // Image 1 (Dining Table and Chairs - Rooftop)
import blogImage2 from '@/assets/sofa2.png';         // Image 2 (Sofa Set with Bar Table - Rooftop)
import blogImage3 from '@/assets/table-chair3.png'; // Image 6 (Bar Table and Stools - Rooftop)
import blogImage4 from '@/assets/chair3.png';         // Image 8 (Green Chair with Cafe Table - Indoor, Window)

// Blog post ka data structure (types)
interface BlogPost {
  id: string;
  imageUrl: string;
  category: string;
  title: string;
  excerpt: string;
  author: string;
  publishDate: string;
  slug: string;
}

// Example Blog Data (Yeh data baad mein backend se fetch hoga)
const blogPosts: BlogPost[] = [
  {
    id: '1',
    imageUrl: blogImage1, // Using Image 1 from assets
    category: 'Decor Tips',
    title: 'Transforming Your Home for Spring', // Changed title for better context
    excerpt: 'Explore innovative ideas to refresh your home\'s ambiance with vibrant colors and natural elements. Create a cozy and inviting space that truly reflects your personality.',
    author: 'Jane Doe',
    publishDate: 'October 26, 2025',
    slug: 'transforming-your-loom-for-spring',
  },
  {
    id: '2',
    imageUrl: blogImage2, // Using Image 2 from assets
    category: 'New Arrivals',
    title: 'Discover Our Latest Furniture Collection',
    excerpt: 'Be at Furniro\'s forefront! Dive into our exclusive range of newly arrived furniture pieces, crafted to perfection with modern aesthetics.',
    author: 'John Smith',
    publishDate: 'October 24, 2025',
    slug: 'discover-our-latest-furniture-collection',
  },
  {
    id: '3',
    imageUrl: blogImage3, // Using Image 6 from assets
    category: 'Dining Decor',
    title: 'Dining Ceutlalils: Crafting Memorable Meals',
    excerpt: 'Elevate your dining experience with our elegant and functional dining room furniture. Learn how to create a perfect setting for unforgettable moments.',
    author: 'Alice Johnson',
    publishDate: 'October 22, 2025',
    slug: 'dining-ceutlalils-memorable-meals',
  },
  {
    id: '4',
    imageUrl: blogImage4, // Using Image 8 from assets
    category: 'Small Space Living',
    title: 'The Art of Hygge: Danish Comfort',
    excerpt: 'Embrace the Danish concept of Hygge to create a warm and cozy atmosphere in your home, especially in compact spaces. Practical tips and furniture choices.',
    author: 'Sarah Lee',
    publishDate: 'October 20, 2025',
    slug: 'the-art-of-hygge-danish-comfort',
  },
  // ... aur posts add karein
];

const BlogList: React.FC = () => {
  return (
    <div className="blog-page-wrapper container">
      {/* Hero Section */}
      <section className="blog-hero-section">
        {/* Overlay for better text readability */}
        <div className="blog-hero-overlay"></div>
        <div className="blog-hero-content">
          <h1>Inspiration & Insights</h1>
          <p>Your guide to stylish living and home decor trends.</p>
        </div>
      </section>

      <div className="blog-content-layout">
        <div className="blog-posts-grid">
          {blogPosts.map((post) => (
            <div key={post.id} className="blog-card">
              <Link to={`/blog/${post.slug}`}>
                <img src={post.imageUrl} alt={post.title} className="blog-card-image" />
              </Link>
              <div className="blog-card-content">
                <span className="blog-category">{post.category}</span>
                <h3 className="blog-card-title">
                  <Link to={`/blog/${post.slug}`}>{post.title}</Link>
                </h3>
                <p className="blog-card-excerpt">{post.excerpt}</p>
                <div className="blog-card-meta">
                  <span>By {post.author}</span>
                  <span>•</span>
                  <span>{post.publishDate}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Sidebar */}
        <aside className="blog-sidebar">
          <div className="sidebar-section">
            <h4>Categories</h4>
            <ul>
              <li><Link to="/blog?category=living">Living Room (5)</Link></li>
              <li><Link to="/blog?category=bedroom">Bedroom (3)</Link></li>
              <li><Link to="/blog?category=dining">Dining (2)</Link></li>
              <li><Link to="/blog?category=outdoor">Outdoor (1)</Link></li>
            </ul>
          </div>
          <div className="sidebar-section">
            <h4>Recent Posts</h4>
            <ul>
              <li><Link to="/blog/hygge-danish-comfort">The Art of Hygge: Danish Comfort</Link></li>
              <li><Link to="/blog/latest-trends-2025">Latest Interior Design Trends for 2025</Link></li>
            </ul>
          </div>
          <div className="sidebar-section">
            <h4>Search Blog</h4>
            <input type="text" placeholder="Search..." className="blog-search-input" />
          </div>
        </aside>
      </div>

      {/* Pagination */}
      <div className="blog-pagination">
        <button className="pagination-btn active">1</button>
        <button className="pagination-btn">2</button>
        <button className="pagination-btn">3</button>
        <button className="pagination-btn">Next</button>
      </div>
    </div>
  );
};

export default BlogList;