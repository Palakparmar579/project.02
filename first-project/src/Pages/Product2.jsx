import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
 

const thumbnails = [
  "https://discoverpilgrim.com/cdn/shop/files/1_2_c658348b-ecea-4e5d-a194-c8e677c395fd.jpg?v=1751288156&width=1000",
  "https://discoverpilgrim.com/cdn/shop/files/2_01e64be7-1eb3-46ba-bb26-65afbfc24261.jpg?v=1751287188&width=1000",
  "https://discoverpilgrim.com/cdn/shop/files/3_85211181-ee1a-42d6-b5ec-21520f8f6cf4.jpg?v=1751288156&width=1000",
  "https://discoverpilgrim.com/cdn/shop/files/4_0fc22d35-4d56-4fb3-87b8-e71d491d4f9d.jpg?v=1751288159&width=1000",
  "https://discoverpilgrim.com/cdn/shop/files/5_17f9fa93-7220-4edf-892c-dd0aea24a136.jpg?v=1751287188&width=1000",
  "https://discoverpilgrim.com/cdn/shop/files/5_1_f4c1e981-7a9b-46b1-ac72-1061e16dbd21.jpg?v=1753708498&width=1000",
  "https://discoverpilgrim.com/cdn/shop/files/7_2_92aa05e7-adaa-4ecb-a770-fa95a3b498f3.jpg?v=1753704693&width=1000"
];

const Product2 = () => {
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
          25% AHA, 2% BHA, 5% PHA Peeling Solution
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

export default Product2;
