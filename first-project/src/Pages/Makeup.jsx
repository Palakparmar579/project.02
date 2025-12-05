import React, { useState } from 'react';


const Makeup = () => {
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
            <img  className='kits-img'src="https://discoverpilgrim.com/cdn/shop/files/1.WB_657e8b6b-7cc3-4187-b353-75b0ef03b2d6.jpg?v=1750903361&width=500"></img>
            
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
            <img  className='kits-img'src="https://discoverpilgrim.com/cdn/shop/files/PureIvory1.jpg?v=1750895818&width=500"></img>
           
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
            <img  className='kits-img'src="https://discoverpilgrim.com/cdn/shop/files/2._WB_WSTRIP_2_1.jpg?v=1750909632&width=500"></img>
            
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
            <img  className='kits-img'src="https://discoverpilgrim.com/cdn/shop/files/The-Red-Stiletto-Liquid-Lipstick-Listing-Images-1080x1080-1_fd962098-08d1-4a5f-af3e-8fa661f59b3e.jpg?v=1750911358&width=500"></img>
            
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
            <img  className='kits-img'src="https://discoverpilgrim.com/cdn/shop/files/Beige-Glow-BB-Cream-Listing-Images-1080x1080-1.jpg?v=1750895811&width=500"></img>
            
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
            <img  className='kits-img'src="https://discoverpilgrim.com/cdn/shop/files/2._wb_w_strip.jpg?v=1750908387&width=500"></img>
            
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
            <img  className='kits-img'src="https://discoverpilgrim.com/cdn/shop/files/2._wb_w_strip_1.jpg?v=1750907548&width=500"></img>
            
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
            <img  className='kits-img'src="https://discoverpilgrim.com/cdn/shop/files/1.Wb-withstrip.jpg?v=1750905448&width=400"></img>
            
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
            <img  className='kits-img'src="https://discoverpilgrim.com/cdn/shop/files/1.wb.jpg?v=1727678901&width=400"></img>
            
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
            <img  className='kits-img'src="https://discoverpilgrim.com/cdn/shop/files/2.WB_W_STRIP.jpg?v=1736858453&width=1000"></img>
            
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

export default Makeup
