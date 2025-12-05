import React, { useState } from 'react';

const Moisturizer = () => {
    const [price, setPrice] = useState(0);
      const [maxPrice] = useState(1750);
    
  return (
    <div>
       <img style={{height:340,borderRadius:10,width:1270}} className='fragnance-img' src="https://discoverpilgrim.com/cdn/shop/files/SALON-PROFESSIONAL-HAIRCARE-HOMEPAGE-BANNER-_1920X520_-1.jpg?v=1750915739&width=2000"></img>
       <div className='homeConcern'>
        <p style={{color:'grey'}}>home/</p>
        <p>Men's Section</p>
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
      <details >
        <summary>Category</summary>
        <div className="filter-section">
          <label><input type="checkbox" /> Face Care (12)</label>
          <label><input type="checkbox" /> Hair Care (4)</label>
        </div>
      </details>
      <hr />

      {/* Subcategory Filter */}
      <details >
        <summary>Subcategory</summary>
        <div className="filter-section">
          <label><input type="checkbox" /> Face Ritual (1)</label>
          <label><input type="checkbox" /> Kits & Combos (11)</label>
          <label><input type="checkbox" /> Combo (1)</label>
        </div>
      </details>
      <hr />

      {/* Product Range Filter */}
      <details >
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
        <h4 className='kits-heading'>10 Products</h4>
      <div className='allCards'>
       <div className='kit-Cards1'>
            <img  className='kits-img'src="https://discoverpilgrim.com/cdn/shop/files/1_14e8229d-6774-4d1f-b7fc-56174be6d7e5.jpg?v=1753167112&width=500"></img>
            <center>
            <h5 className='amazone-heading'>
Redensyl & Anagain Hair Growth Serum</h5>
            <p className='smoothens-para'>New Hair Growth in 28 Days</p>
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
            <img  className='kits-img'src="https://discoverpilgrim.com/cdn/shop/files/Squalane_Glow_Moisturizer_1080x1080_White-background-with-Stamp.jpg?v=1750910040&width=500"></img>
            <center>
            <h5 className='amazone-heading'>Hair Regrowth Kit</h5>
            <p className='smoothens-para'>Promotes Hair Growth</p>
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
            <img  className='kits-img'src="https://discoverpilgrim.com/cdn/shop/files/1.1_ab8cf76e-5ad3-407a-b86a-2b3c087802e1.jpg?v=1750917472&width=500"></img>
            <center>
            <h5 className='amazone-heading'>25% AHA 2% BHA 5% PHA Peeling Solution for Men</h5>
            <p className='smoothens-para'>Reduces Blemishes</p>
            <p className='review-para'><img className='review-icons' src='https://cdn-icons-png.flaticon.com/128/11906/11906637.png'></img>20 reviews</p>
            <p className='units-para'>4 Units</p>
            <p className='price-para'>₹580</p>
            <button className='kit-btn'>Add To Cart</button>
            </center>
        </div>

        <div className='kit-Cards'>
            <img  className='kits-img'src="https://discoverpilgrim.com/cdn/shop/files/Product-Image-1.gif?v=1752612830&width=400"></img>
            <center>
            <h5 className='amazone-heading'>K-Beauty Shampoo + Conditioner Combo</h5>
            <p className='smoothens-para'>Repairs Hair Damage</p>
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
            <img  className='kits-img'src="https://discoverpilgrim.com/cdn/shop/products/white-lotus-day-cream-spf-50-pa-with-camellia-yugdugu-554772.jpg?v=1683285692&width=400"></img>
            <center>
            <h5 className='amazone-heading'>
2% Alpha Arbutin Brightening Serum</h5>
            <p className='smoothens-para'>Reduces Pigmentation</p>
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
            <img  className='kits-img'src="https://discoverpilgrim.com/cdn/shop/files/Hyaluronic-Acid-Oil-Free-Gel-Moisturiser-white-background.jpg?v=1752504842&width=400"></img>
            <center>
            <h5 className='amazone-heading'>Day/Night Combo With French Red Vine</h5>
            <p className='smoothens-para'>Makes Visibly Younger</p>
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
            <img  className='kits-img'src="https://discoverpilgrim.com/cdn/shop/files/Hyaluronic-Acid-Oil-Free-Gel-Moisturiser-white-background.jpg?v=1752504842&width=400"></img>
            <center>
            <h5 className='amazone-heading'>Salicylic & Glycolic Acid Foaming Face Wash</h5>
            <p className='smoothens-para'>Cleanses & Resurfaces Skin</p>
            <p className='review-para'><img className='review-icons' src='https://cdn-icons-png.flaticon.com/128/11906/11906637.png'></img>25 reviews</p>
            <p className='units-para'>8 Units</p>
            <p className='price-para'>₹799</p>
            <button className='kit-btn'>Add To Cart</button>
            </center>
        </div>


        <div className='kit-Cards'>
            <img  className='kits-img'src="https://discoverpilgrim.com/cdn/shop/files/2_Vitamin_C_OIL-FREE_MOISTURIZER_1_whitw_background_1080x1080_a5976d35-3af8-45be-8e8f-e266282660d8.jpg?v=1752490431&width=400"></img>
            <center>
            <h5 className='amazone-heading'>24K Gold Skincare Kit</h5>
            <p className='smoothens-para'>Enhances Natural Glow</p>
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
            <img  className='kits-img'src="https://discoverpilgrim.com/cdn/shop/files/Australian-Tea-Tree-oil-free-moisturizer-white-background-1080x1080.jpg?v=1752497757&width=400"></img>
            <center>
            <h5 className='amazone-heading'>Red Vine Face Cream SPF 30</h5>
            <p className='smoothens-para'>Makes Visibly Younger</p>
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
            <img  className='kits-img'src="https://discoverpilgrim.com/cdn/shop/files/24k-gold-gel-moisturizer_1.jpg?v=1752490431&width=400"></img>
            <center>
            <h5 className='amazone-heading'>Detan & Glow Men Skincare Kit</h5>
            <p className='smoothens-para'>Brightens Skin</p>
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

export default Moisturizer