import React, { useState } from 'react';

const Gifting = () => {
     const [price, setPrice] = useState(0);
      const [maxPrice] = useState(1750);
  return (
    <div>
        <img className='gifting-img' src="https://discoverpilgrim.com/cdn/shop/collections/24K-Gold-Facial-Kit-Festive-Category-Banner-1920x440_1.jpg?v=1730108865&width=1800"></img>
       <div className='KitMain-container'>
    <div className="filter-sidebar">
      <h2 style={{fontSize:'30px'}}>Filter</h2>
      <hr />

      {/* Selected Filter Tag */}
      <div className="selected-filters">
        <span className="filter-tag">× ₹{price} - ₹{maxPrice}</span>
      </div>

      {/* Price Filter */}
      <details >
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
      <details>
        <summary>Category</summary>
        <div className="filter-section">
          <label><input type="checkbox" /> Face Care (12)</label>
          <label><input type="checkbox" /> Hair Care (4)</label>
        </div>
      </details>
      <hr />

      {/* Subcategory Filter */}
      <details>
        <summary>Subcategory</summary>
        <div className="filter-section">
          <label><input type="checkbox" /> Face Ritual (1)</label>
          <label><input type="checkbox" /> Kits & Combos (11)</label>
          <label><input type="checkbox" /> Combo (1)</label>
        </div>
      </details>
      <hr />

      {/* Product Range Filter */}
      <details>
        <summary>Product Range</summary>
        <div className="filter-section">
          <label><input type="checkbox" /> Korean/Jeju Range (11)</label>
          <label><input type="checkbox" /> Squalane Range (1)</label>
          <label><input type="checkbox" /> French/Vino Range (3)</label>
          <label><input type="checkbox" /> Amazon Rainforest Range (1)</label>
        </div>
      </details>
      <hr />

      {/* Skin Type Filter */}
      <details>
        <summary>Skin Type</summary>
        <div className="filter-section">
          <label><input type="checkbox" /> All (4)</label>
        </div>
      </details>

      </div>
   
    <div className='Kit-Combo'>
        <h4 className='kits-heading'>12 Products</h4>
      <div className='allCards'>
       <div className='kit-Cards1'>
            <img  className='kits-img'src="https://discoverpilgrim.com/cdn/shop/files/White-Background-_1000x1000_ffe9d8df-215f-44bb-89cb-d4868fbd57c1.jpg?v=1750885330&width=400"></img>
            <center>
            <h5 className='amazone-heading'>24K Gold Facial Kit For Golden Glow</h5>
            <p className='smoothens-para'>Restores Natural Glow Instantly</p>
            <p className='review-para'><img className='review-icons' src='https://cdn-icons-png.flaticon.com/128/11906/11906637.png'></img>15 reviews</p>
            <p className='units-para'>4 Units</p>
            <div className='price'>
            <p className='price-para'>₹650</p>
            <p className='cut'>₹795</p>
            <p className='off'>(19% OFF)</p>
             </div>
            <button className='kit-btn'>Add To Cart</button>
            </center>
        </div>
        <div className='kit-Cards1'>
            <img  className='kits-img'src="https://discoverpilgrim.com/cdn/shop/files/TheFrenchLoveCollection-WomenEDP_1080x1080_-1.jpg?v=1750888716&width=400"></img>
            <center>
            <h5 className='amazone-heading'>The French Love Collection (3 x 17ml)</h5>
            <p className='smoothens-para'>Premium Gift Set For Women (Designed in France)</p>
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
            <img  className='kits-img'src="https://discoverpilgrim.com/cdn/shop/files/The-Impressions-Collection---Men-EDP-_1080x1080_-1.jpg?v=1750889071&width=500"></img>
            <center>
            <h5 className='amazone-heading'>The Impressions Collection (3 x 20ml)</h5>
            <p className='smoothens-para'>Premium Gift Set For Men (Designed in France)</p>
            <p className='review-para'><img className='review-icons' src='https://cdn-icons-png.flaticon.com/128/11906/11906637.png'></img>20 reviews</p>
            <p className='units-para'>4 Units</p>
            <p className='price-para'>₹580</p>
            <button className='kit-btn'>Add To Cart</button>
            </center>
        </div>

        <div className='kit-Cards'>
            <img  className='kits-img'src="https://discoverpilgrim.com/cdn/shop/files/WebsiteListingImages_ALPHA.jpg?v=1750881161&width=400"></img>
            <center>
            <h5 className='amazone-heading'>Alpha Eau De Parfum</h5>
            <p className='smoothens-para'>Designed in France</p>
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
            <img  className='kits-img'src="https://discoverpilgrim.com/cdn/shop/files/WebsiteListingImages_GREEKGOD.jpg?v=1750881191&width=400"></img>
            <center>
            <h5 className='amazone-heading'>Greek God Eau De Parfum</h5>
            <p className='smoothens-para'>Designed in France</p>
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
            <img  className='kits-img'src="https://discoverpilgrim.com/cdn/shop/files/WebsiteListingImages_ZEN.jpg?v=1750881221&width=400"></img>
            <center>
            <h5 className='amazone-heading'>Zen Eau De Parfum</h5>
            <p className='smoothens-para'>Designed in France</p>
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
            <img  className='kits-img'src="https://discoverpilgrim.com/cdn/shop/files/Detan-_-Glow-Men-Skincare-Kit-Listing-Images-1.jpg?v=1750883903&width=400"></img>
            <center>
            <h5 className='amazone-heading'>Detan & Glow Men Skincare Kit</h5>
            <p className='smoothens-para'>Brightens Skin</p>
            <p className='review-para'><img className='review-icons' src='https://cdn-icons-png.flaticon.com/128/11906/11906637.png'></img>25 reviews</p>
            <p className='units-para'>8 Units</p>
            <p className='price-para'>₹799</p>
            <button className='kit-btn'>Add To Cart</button>
            </center>
        </div>


        <div className='kit-Cards'>
            <img  className='kits-img'src="https://discoverpilgrim.com/cdn/shop/files/Anti-Ageing-Kit-with-French-Red-Vine-Listing-Images-1.jpg?v=1750883922&width=400"></img>
            <center>
            <h5 className='amazone-heading'>Anti-Ageing Kit with French Red Vine</h5>
            <p className='smoothens-para'>Fights Signs of Ageing</p>
            <p className='review-para'><img className='review-icons' src='https://cdn-icons-png.flaticon.com/128/11906/11906637.png'></img>12 reviews</p>
            <p className='units-para'>9 Units</p>
            <div className='price'>
            <p className='price-para'>₹650</p>
            <p className='cut'>₹745</p>
            <p className='off'>(15% OFF)</p>
             </div>
            <button className='kit-btn'>Add To Cart</button>
            </center>
        </div>
        </div>
        <div className='allCards'>
        <div className='kit-Cards'>
            <img  className='kits-img'src="https://discoverpilgrim.com/cdn/shop/files/Daily-Hydration-Kit-with-Spanish-Squalane-Listing-Images-1.jpg?v=1750883976&width=500"></img>
            <center>
            <h5 className='amazone-heading'>Daily Hydration Kit</h5>
            <p className='smoothens-para'>Intensely Hydrates</p>
            <p className='review-para'><img className='review-icons' src='https://cdn-icons-png.flaticon.com/128/11906/11906637.png'></img>25 reviews</p>
            <p className='units-para'>10 Units</p>
            <div className='price'>
            <p className='price-para'>₹500</p>
            <p className='cut'>₹695</p>
            <p className='off'>(10% OFF)</p>
             </div>
            <button className='kit-btn'>Add To Cart</button>
            </center>
        </div>


         
             <div className='kit-Cards'>
            <img  className='kits-img'src="https://discoverpilgrim.com/cdn/shop/files/K-Beauty-Shampoo-_-Conditioner-Combo-Listing-Images-1_56009adb-e25b-4cbc-849f-f997c1006a5f.jpg?v=1750898226&width=400"></img>
            <center>
            <h5 className='amazone-heading'>K-Beauty Shampoo + Conditioner Combo</h5>
            <p className='smoothens-para'>Repairs Hair Damage</p>
            <p className='review-para'><img className='review-icons' src='https://cdn-icons-png.flaticon.com/128/11906/11906637.png'></img>25 reviews</p>
            <p className='units-para'> Units</p>
            <p className='price-para'>₹699</p>
            <button className='kit-btn'>Add To Cart</button>
            </center>
        </div>
        </div>

          

    

    


         <div className='allCards'>
        <div className='kit-Cards'>
            <img  className='kits-img'src="https://discoverpilgrim.com/cdn/shop/files/BlushDuoFlamencoPink1.png?v=1725889619&width=400"></img>
            <center>
            <h5 className='amazone-heading'>The Spanish Collection Blush Duo</h5>
            <p className='smoothens-para'>2-in-1 Compact Duo</p>
            <p className='review-para'><img className='review-icons' src='https://cdn-icons-png.flaticon.com/128/11906/11906637.png'></img>25 reviews</p>
            <p className='units-para'>10 Units</p>
            <div className='price'>
            <p className='price-para'>₹500</p>
            <p className='cut'>₹695</p>
            <p className='off'>(10% OFF)</p>
             </div>
            <button className='kit-btn'>Add To Cart</button>
            </center>
        </div>


         
             <div className='kit-Cards'>
            <img  className='kits-img'src="https://discoverpilgrim.com/cdn/shop/files/1.WB_657e8b6b-7cc3-4187-b353-75b0ef03b2d6.jpg?v=1750903361&width=500"></img>
            <center>
            <h5 className='amazone-heading'>Matte Me Up! Bullet Lipstick</h5>
            <p className='smoothens-para'>Lasts All Day Long</p>
            <p className='review-para'><img className='review-icons' src='https://cdn-icons-png.flaticon.com/128/11906/11906637.png'></img>25 reviews</p>
            <p className='units-para'> Units</p>
            <p className='price-para'>₹699</p>
            <button className='kit-btn'>Add To Cart</button>
            </center>
        </div>
        </div>

    </div>
       </div> 
    </div>
  )
}

export default Gifting