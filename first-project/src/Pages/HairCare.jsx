import React, { useState } from 'react'

const HairCare = () => {
   const [price, setPrice] = useState(0);
    const [maxPrice] = useState(1750);
  return (
    <div>
     <img style={{height:340}} className='fragnance-img' src="https://discoverpilgrim.com/cdn/shop/files/Damage-Control_HomepageBanner_1920x520_02.gif?v=1752058550"></img>
        <div className='homeConcern'>
        <p style={{color:'grey'}}>home/</p>
        <p>Hair Care</p>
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
          <label><input type="checkbox" /> Face Care (2)</label>
          <label><input type="checkbox" /> Hair Care (46)</label>
          
        </div>
      </details>
      <hr />

      {/* Subcategory Filter */}
      <details >
        <summary>Subcategory</summary>
        <div className="filter-section">
          <label><input type="checkbox" /> Face Oil (1)</label>
          <label><input type="checkbox" /> Hair Oil (3)</label>
          <label><input type="checkbox" /> Hair Serum (9)</label>
          <label><input type="checkbox" /> Scalp Serum (3)</label>
          <label><input type="checkbox" /> Kits & Combos (5)</label>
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
            <img  className='kits-img'src="https://discoverpilgrim.com/cdn/shop/files/1_1.jpg?v=1750914640&width=500"></img>
            <center>
            <h5 className='amazone-heading'>Redensl & Anagain Hair Growth Serum</h5>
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
            <img  className='kits-img'src="https://discoverpilgrim.com/cdn/shop/files/1_04c6871a-d4a2-47d6-8aa2-a738884aa72e.jpg?v=1750916081&width=500"></img>
            <center>
            <h5 className='amazone-heading'>
Korean Advanced Damage Repair Conditioner</h5>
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
            <img  className='kits-img'src="https://discoverpilgrim.com/cdn/shop/files/2-white-background-with-ingredients_4.jpg?v=1750914477&width=500"></img>
            <center>
            <h5 className='amazone-heading'>
Patuá & Keratin Smoothening Hair Mask</h5>
            <p className='smoothens-para'>Hydrates & Softens</p>
            <p className='review-para'><img className='review-icons' src='https://cdn-icons-png.flaticon.com/128/11906/11906637.png'></img>20 reviews</p>
            <p className='units-para'>4 Units</p>
            <p className='price-para'>₹580</p>
            <button className='kit-btn'>Add To Cart</button>
            </center>
        </div>

        <div className='kit-Cards'>
            <img  className='kits-img'src="https://discoverpilgrim.com/cdn/shop/files/1_c6e3bdc8-f19d-4586-9eb0-ad922288ed3a.jpg?v=1752504840&width=500"></img>
            <center>
            <h5 className='amazone-heading'>
Patuá & Keratin Smoothening Conditioner</h5>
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
            <img  className='kits-img'src="https://discoverpilgrim.com/cdn/shop/files/Arganoilshampoo_1080x1080_White-background_ba5bee1f-b066-4dac-9928-8dc7b78ec869.jpg?v=1750899035&width=800"></img>
            <center>
            <h5 className='amazone-heading'>Argan Oil Sulfate Free Shampoo</h5>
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
            <img  className='kits-img'src="https://discoverpilgrim.com/cdn/shop/products/Argan-Oil-hair-serum.jpg?v=1683282880&width=400"></img>
            <center>
            <h5 className='amazone-heading'>Argan Oil Hair Serum</h5>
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
            <img  className='kits-img'src="https://discoverpilgrim.com/cdn/shop/files/Patua_Leave-In_Conditioner_1080x1080_Product-Image-with-Ingredients_1.jpg?v=1750914382&width=400"></img>
            <center>
            <h5 className='amazone-heading'>Patuá Leave-In Conditioner</h5>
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
  )
}

export default HairCare
