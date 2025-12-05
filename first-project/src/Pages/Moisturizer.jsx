import React, { useState } from 'react';


const Moisturizer = () => {
    const [price, setPrice] = useState(0);
      const [maxPrice] = useState(1750);
  return (
    <div>
      <img style={{height:380}} className='makeup-img' src="https://discoverpilgrim.com/cdn/shop/collections/collection-1920x520_1.jpg?v=1736492044&width=1800"></img>
      <div className='homeConcern'>
        <p style={{color:'grey'}}>home/</p>
        <p>Concerned Based Kits</p>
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
      <details>
        <summary>Category</summary>
        <div className="filter-section">
          <label><input type="checkbox" /> Makeup (24)</label>
          
        </div>
      </details>
      <hr />

      {/* Subcategory Filter */}
      <details>
        <summary>Subcategory</summary>
        <div className="filter-section">
          <label><input type="checkbox" /> Eyes (7)</label>
          <label><input type="checkbox" /> Face (11)</label>
          <label><input type="checkbox" /> Lips (9)</label>
           <label><input type="checkbox" /> Kits & Combos (1)</label>
        </div>
      </details>
      <hr />

     

      {/* Skin Type Filter */}
      <details >
        <summary>Product Range</summary>
        <div className="filter-section">
          <label><input type="checkbox" />Korean/Jeju Range (1)</label>
        </div>
      </details>

      </div>
   
    <div className='Kit-Combo'>
        <h4 className='kits-heading'>11 Products</h4>
      <div className='allCards'>
       <div className='kit-Cards1'>
            <img  className='kits-img'src="https://discoverpilgrim.com/cdn/shop/files/RV-Face-Wash-_-RV-Face-Scrub-WBCS_805f98eb-308b-4fbd-b6bb-cbfbb0627553.jpg?v=1750914898&width=400"></img>
            
            <h5 className='amazone-heading'>Matte Me Up! Bullet Lipstick</h5>
            <p className='smoothens-para'>Lasts All Day Long</p>
            <p className='review-para'><img className='review-icons' src='https://cdn-icons-png.flaticon.com/128/11906/11906637.png'></img>15 reviews</p>
            <p className='units-para'>20 colors</p>
            <div className='price'>
            <p className='price-para'>₹650</p>
            <p className='cut'>₹795</p>
            <p className='off'>(19% OFF)</p>
             </div>
             <center>
            <button className='kit-btn'>Add To Cart</button>
            </center>
        </div>
        <div className='kit-Cards1'>
            <img  className='kits-img'src="https://discoverpilgrim.com/cdn/shop/files/White-background_1080x1080_9d8b782c-b9fb-4c40-b799-5b459677c354.jpg?v=1750886476&width=400"></img>
           
            <h5 className='amazone-heading'>Dream Matte Serum Foundation</h5>
            <p className='smoothens-para'>Makeup Meets Skincare</p>
            <p className='review-para'><img className='review-icons' src='https://cdn-icons-png.flaticon.com/128/11906/11906637.png'></img>30 reviews</p>
            <p className='units-para'>7 colors</p>
            
            <div className='price'>
            <p className='price-para'>₹650</p>
            <p className='cut'>₹799</p>
            <p className='off'>(19% OFF)</p>
             </div>
              <center>
            <button className='kit-btn'>Add To Cart</button>
            </center>
        </div>
       </div>


        <div className='allCards'>
        <div className='kit-Cards'>
            <img  className='kits-img'src="https://discoverpilgrim.com/cdn/shop/files/Squalane-Glow-Moisturizer-_-Foaming-Face-Wash.jpg?v=1750897835&width=400"></img>
            
            <h5 className='amazone-heading'>Dubai Bling Glitter Lipstick</h5>
            <p className='smoothens-para'>Nourishing & Hydrating</p>
            <p className='review-para'><img className='review-icons' src='https://cdn-icons-png.flaticon.com/128/11906/11906637.png'></img>20 reviews</p>
            <p className='units-para'>5 colors</p>
            <p className='price-para'>₹580</p>
            <center>
            <button className='kit-btn'>Add To Cart</button>
            </center>
        </div>

        <div className='kit-Cards'>
            <img  className='kits-img'src="https://discoverpilgrim.com/cdn/shop/files/Squalane_Glow_Moisturizer_GLOW_GEL_SUNSCREEN_All-Day_Glow_Combo.jpg?v=1751972034&width=500"></img>
            
            <h5 className='amazone-heading'>Matte Me Up! Liquid Lipstick</h5>
            <p className='smoothens-para'>Smooth Glide, Rich Colour</p>
            <p className='review-para'><img className='review-icons' src='https://cdn-icons-png.flaticon.com/128/11906/11906637.png'></img>25 reviews</p>
            <p className='units-para'>8 colors</p>
            <div className='price'>
            <p className='price-para'>₹800</p>
            <p className='cut'>₹900</p>
            <p className='off'>(19% OFF)</p>
             </div>
             <center>
            <button className='kit-btn'>Add To Cart</button>
            </center>
        </div>
         </div>
 

         <div className='allCards'>
        <div className='kit-Cards'>
            <img  className='kits-img'src="https://discoverpilgrim.com/cdn/shop/files/24k-gold-gel-moisturizer_1.jpg?v=1752490431&width=400"></img>
            
            <h5 className='amazone-heading'>Glow BB Cream</h5>
            <p className='smoothens-para'>Natural Glow, Matte Finish</p>
            <p className='review-para'><img className='review-icons' src='https://cdn-icons-png.flaticon.com/128/11906/11906637.png'></img>55 reviews</p>
            <p className='units-para'>7 colors</p>
            <div className='price'>
            <p className='price-para'>₹600</p>
            <p className='cut'>₹795</p>
            <p className='off'>(10% OFF)</p>
             </div>
             <center>
            <button className='kit-btn'>Add To Cart</button>
            </center>
        </div>

        <div className='kit-Cards'>
            <img  className='kits-img'src="https://discoverpilgrim.com/cdn/shop/files/Hyaluronic-Acid-Oil-Free-Gel-Moisturiser-white-background.jpg?v=1752504842&width=400"></img>
            
            <h5 className='amazone-heading'>The Spanish Collection Eyeshadow</h5>
            <p className='smoothens-para'>12-in-1 Palette for Every Mood</p>
            <p className='review-para'><img className='review-icons' src='https://cdn-icons-png.flaticon.com/128/11906/11906637.png'></img>20 reviews</p>
            <p className='units-para'> 2 colors</p>
            <div className='price'>
            <p className='price-para'>₹750</p>
            <p className='cut'>₹895</p>
            <p className='off'>(19% OFF)</p>
             </div>
             <center>
            <button className='kit-btn'>Add To Cart</button>
            </center>
        </div>
        </div>

        <div className='allCards'>
        <div className='kit-Cards'>
            <img  className='kits-img'src="https://discoverpilgrim.com/cdn/shop/products/white-lotus-day-cream-spf-50-pa-with-camellia-yugdugu-554772.jpg?v=1683285692&width=400"></img>
            
            <h5 className='amazone-heading'>Mega Curl Tubing Mascara</h5>
            <p className='smoothens-para'>Next-gen Tubing Technology</p>
            <p className='review-para'><img className='review-icons' src='https://cdn-icons-png.flaticon.com/128/11906/11906637.png'></img>25 reviews</p>
            <p className='units-para'>5ml</p>
            <p className='price-para'>₹799</p>
            <center>
            <button className='kit-btn'>Add To Cart</button>
            </center>
        </div>


        <div className='kit-Cards'>
            <img  className='kits-img'src="https://discoverpilgrim.com/cdn/shop/files/1.1_ab8cf76e-5ad3-407a-b86a-2b3c087802e1.jpg?v=1750917472&width=500"></img>
            
            <h5 className='amazone-heading'>Mega Volume Waterproof Mascara</h5>
            <p className='smoothens-para'>Mega Volume</p>
            <p className='review-para'><img className='review-icons' src='https://cdn-icons-png.flaticon.com/128/11906/11906637.png'></img>12 reviews</p>
            <p className='units-para'>5ml</p>
            <div className='price'>
            <p className='price-para'>₹650</p>
            <p className='cut'>₹745</p>
            <p className='off'>(15% OFF)</p>
             </div>
             <center>
            <button className='kit-btn'>Add To Cart</button>
            </center>
        </div>
        </div>


         <div className='allCards'>
        <div className='kit-Cards'>
            <img  className='kits-img'src="https://discoverpilgrim.com/cdn/shop/files/Squalane_Glow_Moisturizer_1080x1080_White-background-with-Stamp.jpg?v=1750910040&width=400"></img>
            
            <h5 className='amazone-heading'>The Spanish Collection Highlighter Duo</h5>
            <p className='smoothens-para'>2-IN-1 DUO</p>
            <p className='review-para'><img className='review-icons' src='https://cdn-icons-png.flaticon.com/128/11906/11906637.png'></img>25 reviews</p>
            <p className='units-para'>11gm</p>
            <div className='price'>
            <p className='price-para'>₹500</p>
            <p className='cut'>₹695</p>
            <p className='off'>(10% OFF)</p>
             </div>
             <center>
            <button className='kit-btn'>Add To Cart</button>
            </center>
        </div>


         
             <div className='kit-Cards'>
            <img  className='kits-img'src="https://discoverpilgrim.com/cdn/shop/files/1_14e8229d-6774-4d1f-b7fc-56174be6d7e5.jpg?v=1753167112&width=500"></img>
            
            <h5 className='amazone-heading'>Dream Matte Loose Powder</h5>
            <p className='smoothens-para'>Pore Blurring Airbrush Finish That Locks in Makeup All Day</p>
            <p className='review-para'><img className='review-icons' src='https://cdn-icons-png.flaticon.com/128/11906/11906637.png'></img>25 reviews</p>
            <p className='units-para'> 2 colors</p>
            <p className='price-para'>₹699</p>
            <center>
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
