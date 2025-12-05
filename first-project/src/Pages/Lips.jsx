import React, { useState } from 'react';

const Lips = () => {
  const [price, setPrice] = useState(0);
  const [maxPrice] = useState(1750);

  return (
    <div>
        <img className='fragnance-img' src="https://discoverpilgrim.com/cdn/shop/collections/Luxury-Fragrances-Category-Banner-1920x440_1.jpg?v=1706613028&width=1800"></img>
        <div className='homeConcern'>
        <p style={{color:'grey'}}>home/</p>
        <p>Lips Care</p>
        </div>

        <div className='KitMain-container'>
            
    <div className="filter-sidebar">
      <h2 style={{fontSize:'30px'}}>Filter</h2>
      <hr />

      {/* Selected Filter Tag */}
      <div className="selected-filters">
        <span className="filter-tag">× ₹{price} - ₹{maxPrice}</span>
      </div>

      {/* Price Filter */}
      <details open>
        <summary>Price</summary>
        <div className="filter-section">
          <input
            type="range"
            min={0}
            max={maxPrice}
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            className="range-slider"
          />
          <div className="price-inputs">
            <input type="text" value={`₹${price}`} readOnly />
            <span>to</span>
            <input type="text" value={`₹${maxPrice}`} readOnly />
          </div>
        </div>
      </details>
      <hr />

      {/* Category Filter */}
      <details >
        <summary>Category</summary>
        <div className="filter-section">
          <label><input type="checkbox" /> Lip Care (7)</label>
          
        </div>
      </details>
      <hr />

      {/* Subcategory Filter */}
      <details >
        <summary>Subcategory</summary>
        <div className="filter-section">
          <label><input type="checkbox" /> Lip Balm (2)</label>
          <label><input type="checkbox" /> Lip Mask (1)</label>
          <label><input type="checkbox" /> Lip Peel (1)</label>
          <label><input type="checkbox" /> Lip Scrub (1)</label>
          <label><input type="checkbox" /> Lip Serum (1)</label>
        </div>
      </details>
      <hr />

      {/* Product Range Filter */}
      <details >
        <summary>Product Range</summary>
        <div className="filter-section">
          <label><input type="checkbox" /> Australian Vitamin C Range (1)</label>
          <label><input type="checkbox" /> Squalane Range (1)</label>
          
        </div>
      </details>
      <hr />

      {/* Skin Type Filter */}
      <details >
        <summary>Skin Type</summary>
        <div className="filter-section">
          <label><input type="checkbox" /> All (4)</label>
        </div>
      </details>

      </div>
   
    <div className='Kit-Combo'>
        <h4 className='kits-heading'>10 Products</h4>
      <div className='allCards'>
       <div className='kit-Cards1'>
            <img  className='kits-img'src="https://discoverpilgrim.com/cdn/shop/products/squalane-bubblegum-lip-serum-861076.jpg?v=1683284352&width=400"></img>
            <center>
            <h5 className='amazone-heading'>Squalane Bubblegum Lip Serum</h5>
            <p className='smoothens-para'>Hydrates & Softens</p>
            <p className='review-para'><img className='review-icons' src='https://cdn-icons-png.flaticon.com/128/11906/11906637.png'></img>15 reviews</p>
            <p className='units-para'>2 Units</p>
            <div className='price'>
            <p className='price-para'>₹650</p>
            <p className='cut'>₹795</p>
            <p className='off'>(19% OFF)</p>
             </div>
            <button className='kit-btn'>Add To Cart</button>
            </center>
        </div>
        <div className='kit-Cards1'>
            <img  className='kits-img'src="https://discoverpilgrim.com/cdn/shop/products/squalane-bubblegum-lip-balm-222514.jpg?v=1683284342&width=700"></img>
            <center>
            <h5 className='amazone-heading'>Squalane Bubblegum Lip Balm</h5>
            <p className='smoothens-para'>Hydrates & Softens</p>
            <p className='review-para'><img className='review-icons' src='https://cdn-icons-png.flaticon.com/128/11906/11906637.png'></img>30 reviews</p>
            <p className='units-para'>3 Units</p>
            
            <div className='price'>
            <p className='price-para'>₹650</p>
            <p className='cut'>₹799</p>
            <p className='off'>(19% OFF)</p>
             </div>
            <button className='kit-btn'>Add To Cart</button>
            </center>
        </div>
       </div>


        <div className='allCards'>
        <div className='kit-Cards'>
            <img  className='kits-img'src="https://discoverpilgrim.com/cdn/shop/products/squalane-blueberry-lip-scrub-515112.jpg?v=1683284223&width=1000"></img>
            <center>
            <h5 className='amazone-heading'>Squalane Blueberry Lip Scrub</h5>
            <p className='smoothens-para'>Hydrates & Softens</p>
            <p className='review-para'><img className='review-icons' src='https://cdn-icons-png.flaticon.com/128/11906/11906637.png'></img>20 reviews</p>
            <p className='units-para'>4 Units</p>
            <p className='price-para'>₹580</p>
            <button className='kit-btn'>Add To Cart</button>
            </center>
        </div>

        <div className='kit-Cards'>
            <img  className='kits-img'src="https://discoverpilgrim.com/cdn/shop/files/Squalane-Strawberry-Lip-Balm.webp?v=1750917760&width=400"></img>
            <center>
            <h5 className='amazone-heading'>Squalane Strawberry Lip Balm</h5>
            <p className='smoothens-para'>Hydrates & Softens</p>
            <p className='review-para'><img className='review-icons' src='https://cdn-icons-png.flaticon.com/128/11906/11906637.png'></img>25 reviews</p>
            <p className='units-para'>5 Units</p>
            <div className='price'>
            <p className='price-para'>₹800</p>
            <p className='cut'>₹900</p>
            <p className='off'>(19% OFF)</p>
             </div>
            <button className='kit-btn'>Add To Cart</button>
            </center>
        </div>
         </div>
 

         <div className='allCards'>
        <div className='kit-Cards'>
            <img  className='kits-img'src="https://discoverpilgrim.com/cdn/shop/products/squalane-exfoliating-lip-peel-roll-on-528483.jpg?v=1696509499&width=400"></img>
            <center>
            <h5 className='amazone-heading'>Squalane Exfoliating Lip Peel Roll-On</h5>
            <p className='smoothens-para'>Hydrates & Softens</p>
            <p className='review-para'><img className='review-icons' src='https://cdn-icons-png.flaticon.com/128/11906/11906637.png'></img>55 reviews</p>
            <p className='units-para'>7 Units</p>
            <div className='price'>
            <p className='price-para'>₹600</p>
            <p className='cut'>₹795</p>
            <p className='off'>(10% OFF)</p>
             </div>
            <button className='kit-btn'>Add To Cart</button>
            </center>
        </div>

        <div className='kit-Cards'>
            <img  className='kits-img'src="https://discoverpilgrim.com/cdn/shop/files/2_VitaminCLighteningLipSleepingMask_1080x1080_First-image.jpg?v=1750889914&width=400"></img>
            <center>
            <h5 className='amazone-heading'>2% Vitamin C Lightening Lip Sleeping Mask</h5>
            <p className='smoothens-para'>Hydrates & Softens</p>
            <p className='review-para'><img className='review-icons' src='https://cdn-icons-png.flaticon.com/128/11906/11906637.png'></img>20 reviews</p>
            <p className='units-para'> Units</p>
            <div className='price'>
            <p className='price-para'>₹750</p>
            <p className='cut'>₹895</p>
            <p className='off'>(19% OFF)</p>
             </div>
            <button className='kit-btn'>Add To Cart</button>
            </center>
        </div>
        </div>

        <div className='allCards'>
        <div className='kit-Cards'>
            <img  className='kits-img'src="https://discoverpilgrim.com/cdn/shop/products/squalane-bubblegum-lip-sleeping-mask-594383.jpg?v=1683284385&width=400"></img>
            <center>
            <h5 className='amazone-heading'>Squalane Bubblegum Lip Sleeping Mask</h5>
            <p className='smoothens-para'>Hydrates & Softens</p>
            <p className='review-para'><img className='review-icons' src='https://cdn-icons-png.flaticon.com/128/11906/11906637.png'></img>25 reviews</p>
            <p className='units-para'>8 Units</p>
            <p className='price-para'>₹799</p>
            <button className='kit-btn'>Add To Cart</button>
            </center>
        </div>


        
        </div>


        
        

    </div>

    
       </div> 
 </div>   
      
  );
};

export default Lips;
