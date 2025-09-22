// src/pages/AboutUs.tsx
import React from 'react';
import './AboutUs.css'; 

// aboutUsHeroBg import ab yahan nahi chahiye, kyuki image CSS se set ho rahi hai.
// Agar aapko future mein koi aur image JS se set karni ho, tab yahan import kar sakte hain.

// React functional component with TypeScript typing (React.FC)
const AboutUs: React.FC = () => {
    return (
        <> {/* React Fragment */}
            {/* Hero section mein ab style prop ki zaroorat nahi hai, CSS se manage hoga */}
            <section className="about-hero">
                <h1>About Us: Your Home, Our Passion</h1>
            </section>

            <section className="container">
                <div className="about-section">
                    <h2>Welcome to Furniro</h2>
                    <p>Welcome to <span className="highlight">Furniro</span>, where we believe that everyone deserves a beautiful home filled with comfort and style. We are an online e-commerce destination dedicated to bringing you an exquisite collection of modern furniture, elegant home décor, and thoughtful lifestyle products that effortlessly blend quality with affordability.</p>

                    <h3>Our Mission</h3>
                    <p>At Furniro, our mission is simple: to make high-quality, stylish, and affordable furniture accessible to everyone. We're passionate about helping you create spaces that truly reflect your personality and provide a sanctuary from the everyday hustle.</p>

                    <h3>Our Vision</h3>
                    <p>We envision a world where every house is transformed into a beautiful, comfortable, and inspiring home. We dream of being the catalyst that turns your interior design aspirations into a tangible reality, one carefully crafted piece at a time.</p>

                    <h3>Our Values</h3>
                    <p>Our journey is guided by core values that define everything we do:</p>
                    <ul>
                        <li><span className="highlight">Quality Craftsmanship:</span> We handpick products that are built to last, combining durable materials with meticulous design.</li>
                        <li><span className="highlight">Customer Satisfaction:</span> Your happiness is our top priority. We're committed to providing an exceptional shopping experience from start to finish.</li>
                        <li><span className="highlight">Sustainability:</span> We strive to offer products that are not only beautiful but also mindful of our planet, promoting responsible sourcing where possible.</li>
                        <li><span className="highlight">Innovation:</span> We constantly seek new trends and smart solutions to bring you fresh, contemporary designs that evolve with your lifestyle.</li>
                    </ul>

                    <h3>Our Story</h3>
                    <p>Furniro began with a simple idea: that finding the perfect piece of furniture shouldn't be a compromise between style, quality, and price. Our founders, driven by a shared love for interior design and a frustration with limited, expensive options, set out to create an online platform that would bridge this gap. What started as a small dream to offer curated, modern designs has blossomed into a thriving community of home decorators, all seeking to build their ideal living spaces with ease and confidence.</p>

                    <h3>Why Choose Furniro?</h3>
                    <p>We understand that buying furniture is an important decision, and we want you to feel completely confident when you choose Furniro. Here’s why our customers trust us:</p>
                    <ul>
                        <li><span className="highlight">Affordable Prices:</span> We believe great design shouldn't break the bank. We work hard to offer you competitive prices without compromising on quality.</li>
                        <li><span className="highlight">Durable Products:</span> Our furniture is chosen for its longevity, ensuring that your investment stands the test of time.</li>
                        <li><span className="highlight">Modern Designs:</span> Stay ahead of the curve with our trendy and contemporary collections that elevate any room.</li>
                        <li><span className="highlight">Nationwide Delivery:</span> No matter where you are, we ensure your chosen pieces arrive safely and efficiently at your doorstep.</li>
                        <li><span className="highlight">Easy Returns:</span> Your peace of mind is important to us. Our hassle-free return policy ensures a smooth process if something isn't quite right.</li>
                    </ul>
                </div>

                <div className="call-to-action">
                    <h2>Join the Furniro Family!</h2>
                    <p>We invite you to explore our carefully curated selection and discover how easy it is to bring your dream home to life. From cozy sofas to elegant dining sets, stylish décor accents to functional storage solutions – your perfect piece awaits.</p>
                    <a href="/shop" className="btn">Explore Our Store Now</a>
                    <p style={{ marginTop: '20px' }}>Thank you for considering Furniro. We can't wait to help you make your house feel more like home.<br/><strong>Happy Decorating,<br/>The Furniro Team</strong></p>
                </div>
            </section>
        </>
    );
};

export default AboutUs;