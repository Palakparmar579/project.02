import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
 

const thumbnails = [
  "https://discoverpilgrim.com/cdn/shop/files/1_52e7d395-341b-437f-af70-8dceee20ecce.jpg?v=1750913404&width=1000",
  "https://discoverpilgrim.com/cdn/shop/files/2_47016b92-3118-4173-9218-3416ec35b3f6.jpg?v=1750913427&width=1000",
  "https://discoverpilgrim.com/cdn/shop/files/3_2d849f97-cd94-4978-a9aa-a79cdf898198.jpg?v=1750913434&width=1000",
  "https://discoverpilgrim.com/cdn/shop/files/4_f5ea0d7d-eede-474f-bd32-d08ee75a9292.jpg?v=1750913397&width=1000",
  "https://discoverpilgrim.com/cdn/shop/files/5_1f5e9f61-f20b-4dd6-b69e-55f5a65bd604.jpg?v=1750913416&width=1000",
  "https://discoverpilgrim.com/cdn/shop/files/6_796631d7-e399-47ba-a576-ae5968ec1d87.jpg?v=1750913421&width=1000",
  "https://discoverpilgrim.com/cdn/shop/files/7_8d394bde-7406-4b69-9ed3-8548734ff780.jpg?v=1750913410&width=1000"
];

const Product7 = () => {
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
          Korean White Lotus Tinted Sunscreen SPF 50+ PA++++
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

export default Product7;
