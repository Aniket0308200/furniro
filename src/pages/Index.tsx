// Update this page (the content is just a fallback if you fail to update the page)

const Index = () => {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background">
      <div className="text-center">
        <h1 className="mb-4 text-4xl font-bold">Welcome to Your Blank App</h1>
        <p className="text-xl text-muted-foreground">Start building your amazing project here!</p>
      </div>
    </div>
  );
};

export default Index;


/**
 * // src/pages/SingleBlog.tsx
import React from 'react';
import { useParams, Link } from 'react-router-dom';
import './SingleBlog.css';

// Import images from src/assets
import mainBlogImage1 from '@/assets/table-chair1.png'; // Image 1 for main blog post (example)
import innerContentImage1 from '@/assets/sofa1.png';     // Image 7 for an inner content image
import relatedPostImage1 from '@/assets/chair1.png';    // Image 3 for related post 1
import relatedPostImage2 from '@/assets/table-chair2.png';// Image 4 for related post 2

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
  fullContent: string;
}

// Example Blog Data (Backend se aayega)
const allBlogPosts: BlogPost[] = [
  {
    id: '1',
    imageUrl: mainBlogImage1, // Using Image 1 from assets for main post
    category: 'Decor Tips',
    title: 'Transforming Your Home for Spring', // Consistent title
    excerpt: 'Explore innovative ideas to refresh your home\'s ambiance...',
    author: 'Jane Doe',
    publishDate: 'October 26, 2025',
    slug: 'transforming-your-loom-for-spring',
    fullContent: `
      <p>Spring is the season of renewal, and what better way to embrace it than by transforming your home's central gathering space – the living room. At Furniro, we believe that small changes can make a big impact.</p>
      <h3>Start with a Fresh Palette</h3>
      <p>Swap out heavy winter fabrics for lighter, brighter textiles. Think linen throw pillows, sheer curtains, and a soft, pastel-colored rug. These changes instantly brighten the room and make it feel more airy.</p>
      <img src="${innerContentImage1}" alt="Spring Living Room Decor" style="max-width:100%; height:auto; margin: 20px 0;"/>
      <h3>Embrace Natural Elements</h3>
      <p>Bring the outdoors in! Add potted plants, fresh flowers, and natural wood accents. Our collection of <a href="/shop?category=planters">elegant planters</a> and <a href="/shop?category=tables">wooden side tables</a> are perfect for this.</p>
      <h3>Rearrange for Flow and Light</h3>
      <p>Sometimes, simply rearranging your existing furniture can give your room a whole new feel. Position sofas and chairs to maximize natural light and create a more open, inviting flow. Consider adding a new <a href="/shop?category=lighting">floor lamp</a> to illuminate cozy reading nooks.</p>
      <h3>Personal Touches</h3>
      <p>Don't forget the details! Unique <a href="/shop?category=decor">decorative accents</a>, scented candles, and framed art pieces can add character and warmth. Let your personality shine through!</p>
      <p>Ready to give your home a spring makeover? Explore Furniro's vast collection of modern furniture and decor today!</p>
    `,
  },
  { // Adding another post for related posts example
    id: '2',
    imageUrl: relatedPostImage1, // Using Image 3 from assets
    category: 'Bedroom',
    title: 'Cozy Bedroom Retreats: Hygge Inspired Designs',
    excerpt: 'Create a serene and inviting bedroom space with these Hygge-inspired decor tips...',
    author: 'Sarah Lee',
    publishDate: 'October 20, 2025',
    slug: 'cozy-bedroom-retreats-hygge-designs',
    fullContent: `<p>Details about cozy bedrooms...</p><img src="${relatedPostImage2}" alt="Bedroom Decor"/>`
  },
  { // Adding another post for related posts example
    id: '3',
    imageUrl: relatedPostImage2, // Using Image 4 from assets
    category: 'Dining Decor',
    title: 'The Art of Hosting: Essential Dining Room Furniture',
    excerpt: 'Discover the key pieces for creating an unforgettable dining experience...',
    author: 'Alice Johnson',
    publishDate: 'October 18, 2025',
    slug: 'the-art-of-hosting-dining-furniture',
    fullContent: `<p>Details about dining furniture...</p>`
  },
];

const SingleBlog: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();

  const post = allBlogPosts.find((p) => p.slug === slug);

  if (!post) {
    return <div className="container" style={{ padding: '40px', textAlign: 'center' }}>Blog Post not found!</div>;
  }

  return (
    <div className="single-blog-page-wrapper container">
      <header className="single-blog-header">
        <img src={post.imageUrl} alt={post.title} className="single-blog-featured-image" />
        <span className="single-blog-category">{post.category}</span>
        <h1>{post.title}</h1>
        <div className="single-blog-meta">
          <span>By {post.author}</span>
          <span>•</span>
          <span>{post.publishDate}</span>
        </div>
      </header>

      <article className="single-blog-content" dangerouslySetInnerHTML={{ __html: post.fullContent }}>
      </article>

      <section className="single-blog-cta">
        <h2>Ready to transform your home?</h2>
        <p>Explore our beautiful furniture collections that complement every style.</p>
        <Link to="/shop" className="btn">Shop Now</Link>
      </section>

      <section className="single-blog-related-posts">
        <h3>Related Posts</h3>
        <div className="related-posts-grid">
          {allBlogPosts
            .filter(p => p.category === post.category && p.id !== post.id)
            .slice(0, 3)
            .map(relatedPost => (
              <div key={relatedPost.id} className="related-post-card">
                <Link to={`/blog/${relatedPost.slug}`}>
                    <img src={relatedPost.imageUrl} alt={relatedPost.title} className="related-post-image" />
                </Link>
                <h4><Link to={`/blog/${relatedPost.slug}`}>{relatedPost.title}</Link></h4>
                <span className="related-post-meta">{relatedPost.publishDate}</span>
              </div>
            ))}
        </div>
      </section>
    </div>
  );
};

export default SingleBlog;
 */