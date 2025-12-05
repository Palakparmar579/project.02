import React, { useState } from 'react'

import { useLocation } from 'react-router-dom'
const Details = () => {
    const location=useLocation();
    const item=location.state;
     const [mainImage, setMainImage] = useState(thumbnails[0]);
  return (
    <div>
        <div className="product-container">
         <div className="product-left">
          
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
            
          
        </div>
         <div className="main-image"> 
          <img src={mainImage} alt="Main Display" />
        </div>
      </div>
       

       {/* Right Section */}

        <div className="product-right">
        <h3 className="product-category">{item.productCategory}</h3>
        <h1 className="product-title">{item.productTitle}</h1>
        <p className="product-tagline">{item.productTagline}</p>
        <p className="product-price">{item.productPrice}</p>
        <p className="product-tax">{item.productTax}</p>
        <p className="product-stats">{item.productStats}</p>
        <div className="product-rating">
          <span className="rating">{item.productRating}</span>{item.productRateH}

        </div>

         {/* Offers */}

          <div className="why-love">
          <h2 className='Why-Love'>{item.WhyLove}</h2>
          <div className="why-item">
            <h4>{item.Glowing}</h4>
            <p>{item.Percent}</p>
          </div>
        <div className="why-item">
            <h4>{item.Reduce}</h4>

          </div>
          <div className="why-item">
            <h4>{item.Evens}</h4>
          </div>
          
    </div>


    </div>
    </div>
    
  )
}

export default Details