import React, { useState } from 'react';

const Card = () => {
  const [price, setPrice] = useState(0);
  const [maxPrice] = useState(1750);

  return (
    <div>
           <img style={{height:340}} className='fragnance-img' src="https://discoverpilgrim.com/cdn/shop/files/Damage-Control_HomepageBanner_1920x520_02.gif?v=1752058550"></img>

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
            <img  className='kits-img'src="https://discoverpilgrim.com/cdn/shop/files/Amazon-Rainforest-Shampoo-_-Conditioner-Combo-Listing-Images-1.jpg?v=1750884143&width=1000"></img>
            <center>
            <h5 className='amazone-heading'>Amazon Rainforest Shampoo + Conditioner Combo</h5>
            <p className='smoothens-para'>Smoothens Hair</p>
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
            <img  className='kits-img'src="https://discoverpilgrim.com/cdn/shop/files/Advanced-Anti-Acne-Kit-Listing-Images-1.jpg?v=1750883698&width=400"></img>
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
            <img  className='kits-img'src="https://discoverpilgrim.com/cdn/shop/files/Hair-Regrowth-Kit-Listing-Images-1_eb92389a-e012-4f7a-b188-a05e88129b8b.jpg?v=1750898183&width=400"></img>
            <center>
            <h5 className='amazone-heading'>Retinol Night Skincare Combo</h5>
            <p className='smoothens-para'>Reduces fine lines</p>
            <p className='review-para'><img className='review-icons' src='https://cdn-icons-png.flaticon.com/128/11906/11906637.png'></img>20 reviews</p>
            <p className='units-para'>4 Units</p>
            <p className='price-para'>₹580</p>
            <button className='kit-btn'>Add To Cart</button>
            </center>
        </div>

        <div className='kit-Cards'>
            <img  className='kits-img'src="https://discoverpilgrim.com/cdn/shop/files/Retinol-Night-Skincare-Combo-Listing-Images-1.jpg?v=1750884119&width=400"></img>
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
            <img  className='kits-img'src="https://discoverpilgrim.com/cdn/shop/files/K-Beauty-Shampoo-_-Conditioner-Combo-Listing-Images-1_56009adb-e25b-4cbc-849f-f997c1006a5f.jpg?v=1750898226&width=400"></img>
            <center>
            <h5 className='amazone-heading'>Daily Hydration Kit</h5>
            <p className='smoothens-para'>Intensely Hydrates</p>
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
            <img  className='kits-img'src="https://discoverpilgrim.com/cdn/shop/files/Daily-Hydration-Kit-with-Spanish-Squalane-Listing-Images-1.jpg?v=1750883976&width=400"></img>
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
            <img  className='kits-img'src="https://discoverpilgrim.com/cdn/shop/files/Day-Night-Combo-With-French-Red-Vine-Listing-Images-2.jpg?v=1750913452&width=400"></img>
            <center>
            <h5 className='amazone-heading'>Korean Beauty Daily Glow Kit</h5>
            <p className='smoothens-para'>Skin Brightening</p>
            <p className='review-para'><img className='review-icons' src='https://cdn-icons-png.flaticon.com/128/11906/11906637.png'></img>25 reviews</p>
            <p className='units-para'>8 Units</p>
            <p className='price-para'>₹799</p>
            <button className='kit-btn'>Add To Cart</button>
            </center>
        </div>


        <div className='kit-Cards'>
            <img  className='kits-img'src="https://discoverpilgrim.com/cdn/shop/files/Korean-Beauty-Daily-Glow-Kit-Listing-Images-1.jpg?v=1750883789&width=400"></img>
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
            <img  className='kits-img'src="https://discoverpilgrim.com/cdn/shop/products/24K_Gold_Skincare_Kit_-_1_1.jpg?v=1683281008&width=400"></img>
            <center>
            <h5 className='amazone-heading'>Anti-Ageing Kit with French Red Vine</h5>
            <p className='smoothens-para'>Fights Signs of Ageing</p>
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
            <img  className='kits-img'src="https://discoverpilgrim.com/cdn/shop/files/Marks-Removal-Kit-Listing-Images-1.jpg?v=1750883873&width=400"></img>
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
      
  );
};

export default Card;
