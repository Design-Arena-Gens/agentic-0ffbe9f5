'use client'

import { useState } from 'react'

const plants = [
  {
    id: 1,
    name: 'Monstera Deliciosa',
    price: 45.99,
    description: 'Large tropical plant with stunning split leaves. Perfect for bright, indirect light.',
    icon: '🌿'
  },
  {
    id: 2,
    name: 'Snake Plant',
    price: 29.99,
    description: 'Low-maintenance succulent that thrives in almost any condition. Great for beginners.',
    icon: '🪴'
  },
  {
    id: 3,
    name: 'Fiddle Leaf Fig',
    price: 65.99,
    description: 'Dramatic tree with large violin-shaped leaves. A statement piece for any room.',
    icon: '🌳'
  },
  {
    id: 4,
    name: 'Pothos',
    price: 19.99,
    description: 'Trailing vine plant that purifies air. Easy to grow and propagate.',
    icon: '🍃'
  },
  {
    id: 5,
    name: 'Peace Lily',
    price: 34.99,
    description: 'Elegant flowering plant with glossy leaves. Thrives in low to medium light.',
    icon: '🌺'
  },
  {
    id: 6,
    name: 'Rubber Plant',
    price: 39.99,
    description: 'Bold plant with thick, glossy leaves. Excellent for adding height to your space.',
    icon: '🌱'
  }
]

export default function Home() {
  const [cart, setCart] = useState<number[]>([])

  const addToCart = (id: number) => {
    setCart([...cart, id])
    alert('Added to cart!')
  }

  return (
    <>
      <header>
        <div className="container">
          <h1>🌱 Green Haven Plant Nursery</h1>
          <p>Premium plants for your home and garden</p>
        </div>
      </header>

      <nav>
        <div className="container">
          <ul>
            <li><a href="#home">Home</a></li>
            <li><a href="#products">Plants</a></li>
            <li><a href="#about">About</a></li>
            <li><a href="#contact">Contact</a></li>
            <li><a href="#cart">Cart ({cart.length})</a></li>
          </ul>
        </div>
      </nav>

      <section className="hero">
        <div className="container">
          <h2>Bring Nature Into Your Home</h2>
          <p>Discover our curated collection of beautiful, healthy plants</p>
          <a href="#products" className="btn">Shop Now</a>
        </div>
      </section>

      <section className="section" id="products">
        <div className="container">
          <h2>Our Plants</h2>
          <div className="products">
            {plants.map(plant => (
              <div key={plant.id} className="product-card">
                <div className="product-image">
                  {plant.icon}
                </div>
                <div className="product-info">
                  <h3>{plant.name}</h3>
                  <p>{plant.description}</p>
                  <div className="price">${plant.price}</div>
                  <button
                    className="add-to-cart"
                    onClick={() => addToCart(plant.id)}
                  >
                    Add to Cart
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <h2>Why Choose Green Haven?</h2>
          <div className="features">
            <div className="feature">
              <div className="feature-icon">🚚</div>
              <h3>Free Delivery</h3>
              <p>Free shipping on orders over $50. Fast and secure delivery to your door.</p>
            </div>
            <div className="feature">
              <div className="feature-icon">💚</div>
              <h3>Healthy Plants</h3>
              <p>All plants are carefully inspected and guaranteed healthy upon arrival.</p>
            </div>
            <div className="feature">
              <div className="feature-icon">📚</div>
              <h3>Care Guides</h3>
              <p>Detailed care instructions included with every purchase to ensure success.</p>
            </div>
            <div className="feature">
              <div className="feature-icon">🌟</div>
              <h3>Expert Support</h3>
              <p>Our plant experts are here to help with any questions you may have.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="section about" id="about">
        <div className="container">
          <h2>About Us</h2>
          <div className="about-content">
            <p>
              At Green Haven Plant Nursery, we believe that every home deserves the beauty and
              tranquility that plants bring. Founded in 2020, we've grown from a small local
              greenhouse to a trusted online source for premium houseplants and gardening supplies.
            </p>
            <p style={{ marginTop: '1rem' }}>
              Our team of passionate horticulturists carefully selects and nurtures each plant,
              ensuring you receive only the healthiest specimens. We're committed to sustainable
              practices and educating our customers about plant care.
            </p>
          </div>
        </div>
      </section>

      <footer>
        <div className="container">
          <div className="footer-content">
            <div className="footer-section">
              <h3>Shop</h3>
              <ul>
                <li><a href="#products">All Plants</a></li>
                <li><a href="#products">Indoor Plants</a></li>
                <li><a href="#products">Outdoor Plants</a></li>
                <li><a href="#products">Succulents</a></li>
              </ul>
            </div>
            <div className="footer-section">
              <h3>Customer Service</h3>
              <ul>
                <li><a href="#contact">Contact Us</a></li>
                <li><a href="#shipping">Shipping Info</a></li>
                <li><a href="#returns">Returns</a></li>
                <li><a href="#faq">FAQ</a></li>
              </ul>
            </div>
            <div className="footer-section">
              <h3>Connect</h3>
              <ul>
                <li><a href="#instagram">Instagram</a></li>
                <li><a href="#facebook">Facebook</a></li>
                <li><a href="#pinterest">Pinterest</a></li>
                <li><a href="#newsletter">Newsletter</a></li>
              </ul>
            </div>
            <div className="footer-section">
              <h3>Contact</h3>
              <p>Email: info@greenhaven.com</p>
              <p>Phone: (555) 123-4567</p>
              <p>Hours: Mon-Sat 9am-6pm</p>
            </div>
          </div>
          <div className="footer-bottom">
            <p>&copy; 2024 Green Haven Plant Nursery. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </>
  )
}
