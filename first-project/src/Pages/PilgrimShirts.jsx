import React, { useState } from 'react'

const PilgrimShirts = () => {
    const [price, setPrice] = useState(0);
          const [maxPrice] = useState(1750);
  return(
    <div>
       <img className='makeup-img' src="https://discoverpilgrim.com/cdn/shop/files/Store-Locator-Desktop-Banner-192.png?v=1750913976&width=2000"></img>
      <div className='homeConcern'>
        <p style={{color:'grey'}}>home/</p>
        <p>Pilgrim shirt</p>
        </div>
                <div className='KitMain-container'>
    <div className="filter-sidebar">
      <h2 style={{fontSize:'30px'}}>Filter</h2>
      <hr />

      {/* Selected Filter Tag */}
      <div className="selected-filters">
        <span className="filter-tag">× ₹{price} - ₹{maxPrice}</span>
      </div>

      {/*Price Filter*/}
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
      </div>
    <div className='Kit-Combo'>
        <h4 className='kits-heading'>3 Products</h4>
      <div className='allCards'>
       <div className='kit-Cards1'>
            <img  className='kits-img'src="https://discoverpilgrim.com/cdn/shop/files/Pilgrim_T-Shirt_1080x1080_5.jpg?v=1750900705&width=400"></img>
            
            <h5 className='amazone-heading'>Pilgrim T-shirt</h5>
            <p className='smoothens-para'>100% cotton</p>
            <p className='review-para'><img className='review-icons' src='https://cdn-icons-png.flaticon.com/128/11906/11906637.png'></img>15 reviews</p>
            <p className='units-para'>20 colors</p>
            <div className='price'>
            <p className='price-para'>₹650</p>
            <p className='cut'>₹795</p>
            <p className='off'>(19% OFF)</p>
             </div>
             <center>
            <button className='kit-btn'>Select Variant</button>
            </center>
        </div>
        <div className='kit-Cards1'>
            <img  className='kits-img'src="https://discoverpilgrim.com/cdn/shop/files/ExploreratHeartT-Shirt_1080x1080_5.jpg?v=1750900637&width=400"></img>
           
            <h5 className='amazone-heading'>Pilgrim T-shirt</h5>
            <p className='smoothens-para'>100% Cotton</p>
            <p className='review-para'><img className='review-icons' src='https://cdn-icons-png.flaticon.com/128/11906/11906637.png'></img>30 reviews</p>
            <p className='units-para'>7 colors</p>
            
            <div className='price'>
            <p className='price-para'>₹650</p>
            <p className='cut'>₹799</p>
            <p className='off'>(19% OFF)</p>
             </div>
              <center>
            <button className='kit-btn'>Select Variant</button>
            </center>
        </div>
       </div>


        <div className='allCards'>
        <div className='kit-Cards'>
            <img  className='kits-img'src="https://discoverpilgrim.com/cdn/shop/files/LifeisaJourneyT-Shirt_1080x1080_5.jpg?v=1750900618&width=1000"></img>
            
            <h5 className='amazone-heading'>Pilgrim T-shirt</h5>
            <p className='smoothens-para'>100% cotton</p>
            <p className='review-para'><img className='review-icons' src='https://cdn-icons-png.flaticon.com/128/11906/11906637.png'></img>20 reviews</p>
            <p className='units-para'>5 colors</p>
            <p className='price-para'>₹580</p>
            <center>
            <button className='kit-btn'>Select Variant</button>
            </center>
        </div>

    </div>
    </div>
    </div>
    </div>
  )
}

export default PilgrimShirts
