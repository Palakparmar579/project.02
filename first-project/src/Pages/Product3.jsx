import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
 

const thumbnails = [
  "https://discoverpilgrim.com/cdn/shop/files/1.3.jpg?v=1750917858&width=1000",
  "https://discoverpilgrim.com/cdn/shop/files/2_a1c50ef8-755e-4c94-a0a4-107952e60186.jpg?v=1750917802&width=1000",
  "https://discoverpilgrim.com/cdn/shop/files/2_55e171a5-2f55-4d76-8aa7-0e8e6d6d4ac0.jpg?v=1750917841&width=1000",
  "https://discoverpilgrim.com/cdn/shop/files/4_784061a7-f096-44df-a990-6cc3e890d94a.jpg?v=1750917809&width=1000",
  "https://discoverpilgrim.com/cdn/shop/files/6_c10ede1f-b333-4e2b-889e-0570b7c30d60.jpg?v=1750917821&width=1000",
  "https://discoverpilgrim.com/cdn/shop/files/7_ab171cf0-6abc-4fc9-ad97-44e68121bfb5.jpg?v=1750917834&width=1000",
  "https://discoverpilgrim.com/cdn/shop/files/5_29f01203-8df8-4653-b979-6bdb9c18c9eb.jpg?v=1750917852&width=1000"
];

const Product3 = () => {
  const [mainImage, setMainImage] = useState(thumbnails[0]);

  const [activeTab, setActiveTab] = useState('description');

   const [quantity, setQuantity] = useState(1);

  const increment = () => setQuantity(q => q + 1);
  const decrement = () => setQuantity(q => (q > 1 ? q - 1 : 1));
const navigate=useNavigate()
const AddTC=()=>{
  navigate("/AddToCart")
}

  return (
    <div>
    <div className="product-container">
      {/* Left Section */}
      <div className="product-left">
        <div className="product-images">
          {thumbnails.map((src, index) => (
            <img
              key={index}
              src={src}
              alt={`thumb-${index}`}
              className={`thumb ${mainImage === src ? "active-thumb" : ""}`}
              onClick={() => setMainImage(src)}
            />
          ))}
        </div>
        <div className="main-image">
          <img src={mainImage} alt="Main Display" />
        </div>
      </div>

      {/* Right Section */}
      <div className="product-right">
        <h3 className="product-category">#1 IN SKINCARE</h3>
        <h1 className="product-title">
          
        </h1>
        <p className="product-tagline">Discover Glowing, Brighter Skin</p>
        <p className="product-price">₹654</p>
        <p className="product-tax">MRP inclusive of all taxes</p>

        <div className="product-rating">
          <span className="rating">⭐ 4.6</span> 5335 Verified Reviews
        </div>
        <p className="product-stats">
          50,000+ people bought this product in last 30 days.
        </p>

        {/* Offers */}
        <div className="offers-section">
          <div className="offer-card">Buy 1 Get 1 FREE</div>
          <div className="offer-card">Buy 2 Get 2 FREE + Free Jute Bag</div>
        </div>

        {/* Why You'll Love It */}
        <div className="why-love">
          <h2>Why you'll love it</h2>
          <div className="why-item">
            <h4>Glowing, Brighter Skin in 5 Days*</h4>
            <p>
              10% Vitamin C and 5% Niacinamide delivers glowing, brighter skin in
              5 days.
            </p>
          </div>
          <div className="why-item">
            <h4>Reduces Dark Spots in 3 Days*</h4>
          </div>
          <div className="why-item">
            <h4>Evens Skin Tone</h4>
          </div>
        </div>
        </div>
        </div>

         <div className="product-tabs-container">
      <div className="tabs-header">
        <div
          className={`tab ${activeTab === 'description' ? 'active' : ''}`}
          onClick={() => setActiveTab('description')}
        >
          Description
        </div>
        <div
          className={`tab ${activeTab === 'howToUse' ? 'active' : ''}`}
          onClick={() => setActiveTab('howToUse')}
        >
          How to use
        </div>
      </div>
      <div className="tab-content">
        {activeTab === 'description' && (
          <div className="description">
            <h2>Product Description</h2>
            <p><strong>Size:</strong> 30 ml | 1.01 fl. oz.</p>
            <p><strong>Suitable For:</strong> All Skin Types</p>
            <p className="highlight">
              Achieve Glowing, Brighter Skin and Reduce Dark Spots in Just 5 Days
            </p>
            <p>
              Get radiant, even-toned skin with our clinically tested 10% Vitamin C Face Serum,
              specially designed to target dark spots, uneven skin tone, and dullness. This powerful...
            </p>
            <a className="read-more" href="#">Read More &rarr;</a>
          </div>
        )}
        {activeTab === 'howToUse' && (
          <div className="how-to-use">
            <h2>How To Use</h2>
            <ul>
              <li>Apply 3–5 drops to cleansed face and neck. Pat it in gently.</li>
              <li>Use a broad spectrum sunscreen SPF30+ while using this product.</li>
            </ul>
          </div>
        )}
      </div>
    </div>
    <div className="Key-Ingredients">
        <h2 className="key-heading">Key Ingredients</h2>
       <img  style={{height:420,width:350,marginLeft:50}}src="https://cdn.shopify.com/s/files/1/0620/1629/1045/files/10_-Vitamin-C-_-3-0-EAA_-1080x1500.jpg?v=1720528737"></img>
       <img  style={{height:420,width:350,marginLeft:50,}} src="https://cdn.shopify.com/s/files/1/0620/1629/1045/files/5_-Niacinamide-1080x1500.jpg?v=1720528737"></img>
       <img  style={{height:420,width:350,marginLeft:50}} src="https://cdn.shopify.com/s/files/1/0620/1629/1045/files/Australian-Kakadu-Plum-1080x1500_74ab11bb-bf85-42f9-b2a9-d33d18ab8ce6.jpg?v=1720528738"></img>
       </div>
        <div className="sticky-cart-container">
      <div className="product-info">
        <p className="product-title">10% Vitamin C Face Serum For Daily Brightness</p>
        <p className="product-price">₹545</p>
      </div>
      <div className="action-section">
        <div className="quantity-box">
          <button onClick={decrement}>−</button>
          <span>{quantity}</span>
          <button onClick={increment}>+</button>
        </div>
        <div onClick={AddTC}>
        <button className="add-to-cart-button">Add To Cart</button>
      </div>
      </div>
   </div>
   </div>
  );
};

export default Product3;
