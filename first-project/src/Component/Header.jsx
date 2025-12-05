import React, { useState } from 'react';
import { useNavigate } from "react-router-dom";

const Header=()=>{
 
   const [isFocused, setIsFocused] = useState(false);
  
    const trendingSearches = [
      'Sunscreen','Face Wash',
      'Shampoo','Moisturizers'
      ,'Face Serum'
      ,'Hair & care',
      'Makeup','Fragnance'
     
    ];
   const navigate=useNavigate()
  const kitsCombo=()=>{
    navigate("/Card")
  }
  const Salon=()=>{
    navigate("/Salon")
  }
  const Men=()=>{
    navigate("/Men")
  }
  
  const Frag=()=>{
    navigate("/Fragnance")
  }
  const MakeUp=()=>{
    navigate("/Makeup")
  }
  const Gift=()=>{
    navigate("/Gifting")
  }
 const Login=()=>{
    navigate("/LoginIcon")
  }
  const Cart=()=>{
    navigate("/Cart")
  }
  const Truck=()=>{
    navigate("/InnerTruck")
  }
  const HC=()=>{
    navigate("/HairCare")
  }
 const Headlip=()=>{
  navigate("/Lips")
 }
  return (


    <div>
       
  <title>Project 2</title>
  <link rel="stylesheet" href="project.css" />
  <link
    rel="stylesheet"
    href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.6.0/css/all.min.css"
  />
  <link
    href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css"
    rel="stylesheet"
    integrity="sha384-QWTKZyjpPEjISv5WaRU9OFeRpok6YctnYmDr5pNlyT2bRjXh0JMhjY6hW+ALEwIH"
    crossOrigin="anonymous"
  />
  <link
    href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css"
    rel="stylesheet"
    integrity="sha384-QWTKZyjpPEjISv5WaRU9OFeRpok6YctnYmDr5pNlyT2bRjXh0JMhjY6hW+ALEwIH"
    crossOrigin="anonymous"
  />
  
      <nav>
    <div className="containerabc">
      <div className="content">
        <img
          style={{height:30,marginLeft:-40}}
          src="https://discoverpilgrim.com/cdn/shop/files/Pilgrim-New-Logo-Without-Tagline_280x.png?v=1689940696"
        />
      </div>
      <div className="nav-links">
        <ul>
          <div onClick={kitsCombo}>
          <li>Kits&amp;Combos</li>
          </div>
          <div onClick={Salon}>
          <li>Salon</li>
          </div>
          <div onClick={Men}>
             <li>Men</li>
          </div>
          
          <div onClick={HC}>
         <div className="nav-item">
    HairCare
   
    <div className="mega-menu">
      <div className="mega-column">
        <h4>By Type</h4>
        <ul>
          <li>Scalp Scrub</li>
          <li>Shampoo</li>
          <li>Hair Conditioner</li>
          <li>Hair Mask</li>
          <li>
            Hair Serum <br />
            <span className="badge trending">TRENDING</span>
          </li>
          <li>Hair Oil</li>
          <li className="link-underline">See All Hair Care Products</li>
        </ul>
      </div>
      <div className="mega-column1">
        <h4>By Concern</h4>
        <ul>
          <li>
            Dandruff Control <br />
            <span className="badge green">UP TO 100% REDUCTION</span>
          </li>
          <li>Hair Fall &amp; Hair Growth</li>
          <li>Pollution Defence</li>
          <li>Dry &amp; Frizzy Hair</li>
          <li>
            Damage Repair <br />
            <span className="badge new">NEW LAUNCH</span>
          </li>
          <li>Hair Spa</li>
          <li>Anti - Grey Hair</li>
        </ul>
      </div>
      <div className="mega-column2">
        <h4>By Ingredient</h4>
        <ul>
          <li>Redensyl</li>
          <li>
            Korean Rice Water <br />
            <span className="badge new">NEW LAUNCH</span>
          </li>
          <li>Tea Tree</li>
          <li>Rosemary</li>
          <li>Patuá</li>
        </ul>
      </div>
      <div className="mega-image">
        <img style={{height:'270px',width:'190px'}}
          src="https://discoverpilgrim.com/cdn/shop/files/Hair-Care-400x560_31084d9f-3ba7-4ebe-8de2-cc9fec47bf29.png?v=1750898842&width=400"
          alt="Hair Care"
        />
      </div>
    </div>
 </div>
</div>


         <div onClick={Gift}>
         <div className="nav-item">
    Gifting
   
    <div className="mega-menu">
      <div className="mega-columnGift">
        <h4>Gift Finder</h4>
        <ul>
          <li>Gifts under 499</li>
          <li>Gifts under 599</li>
          <li>Gifts under 699</li>
          <li>Gifts under 799</li>
          <li>
             Kits & Duos
          </li>
          
          
        </ul>
      </div>
      <div className="mega-columnGift1">
        <h4>Corporate Gifting</h4>
        
      </div>
      <div className="mega-columnGift2">
        <h4>eGift Cards</h4>
        
      </div>
      <div className="mega-image">
        <img style={{height:'270px',width:'190px',marginTop:"70px",marginBottom:'10px'}}
          src="https://discoverpilgrim.com/cdn/shop/files/Gifting-400x560_7427dce3-d8fe-4282-8228-401d4b148d0c.png?v=1750898829&width=400"
          alt="Hair Care"
        />
      </div>
    </div>
 </div>
 </div>

          <div onClick={Frag}>
         <div className="nav-item">
    Fragnance
   
    <div className="mega-menu">
      <div className="mega-columnFrag">
        <h4>Perfumes</h4>
        <ul>
          <li>Zen Eau De Parfum</li>
          <li>Greek God Eau De Parfum</li>
          <li>Alpha Eau De Parfum</li>
          <li>The French Love Collection</li>
          <li>The Impressions Collection</li>
          <li>The Impressions Collection (3 x 100ml)</li>
          <li>The Day & Night Fragrance Duo</li>
          
        </ul>
      </div>
      <div className="mega-columnFrag1">
        <h4>Body Mists</h4>
        <ul>
          <li>French Kiss Body Mist</li>
          <li>Summer Escape Body Mist</li>
          
        </ul>
      </div>
     
      <div className="mega-image">
        <img style={{height:'270px',width:'190px',marginTop:"20px",marginLeft:"2px"}}
          src="https://discoverpilgrim.com/cdn/shop/files/Perfumes-400x560.png?v=1750898859&width=400"
          alt="Hair Care"
        />
      </div>
      <div className="mega-image">
        <img style={{height:'270px',width:'190px',marginTop:"20px",marginLeft:"5px",marginRight:"90px"}}
          src="https://discoverpilgrim.com/cdn/shop/files/Body-Mists-400x560.png?v=1750898853&width=400"
          alt="Hair Care"
        />
      </div>
    </div>
 </div>
</div>
            
            <div onClick={MakeUp}>
           <div className="nav-item">
    Makeup
   
    <div className="mega-menu">
      <div className="mega-columnMakeup">
        <h4>Lips</h4>
        <ul>
          <li>Glitter Lipstick
            <br></br>
            <span className="badge Makeup">VIRAL ON INSTAGRAM</span></li>

          <li>4-Shade Mini Lipstick Pack</li>
          <li>Bullet Lipstick</li>
          <li>Liquid Lipstick</li>
          <li>Lip & Cheek Tint</li>
        </ul>
      </div>
      <div className="mega-columnMakeup1">
        <h4>Face</h4>
        <ul>
          <li>Loose PowderNew</li>
          <li>Concealer</li>
          <li>2-in-1 Highlighter</li>
          <li>2-in-1 Blush</li>
          <li>Illuminating Moisturizer</li>
          <li>Primer</li>
          <li>Matte Serum Foundation</li>
          <li>Matte Compact Powder</li>
          <li>BB Cream</li>
          <li>Makeup Setting Spray</li>
        </ul>
      </div>
      <div className="mega-columnMakeup2">
        <h4>Eyes</h4>
        <ul>
          <li>EyeshadowNew</li>
          <li>Mascara</li>
          <li>Black Eyeliner</li>
          <li>Metallic Eyeliner</li>
          <li>Kajal</li>
        </ul>
      </div>
      <div className="mega-image">
        <img style={{height:'270px',width:'190px',marginLeft:'-100px',marginTop:"20px"}}
          src="https://discoverpilgrim.com/cdn/shop/files/Makeup-400x560_82e040e9-722a-4284-8f57-77cf47034fd8.png?v=1750898865&width=400"
          alt="Hair Care"
        />
      </div>
    </div>
 </div>
 </div> 
          <div onClick={Headlip}>
          <li>Lips</li>
          </div>
        </ul>
        
      </div>
     
      <div className="socialIcons">
    
          <div className="search-container">
      <input
        type="text"
        className="search-input"
        placeholder="Search for more"
        onFocus={() => setIsFocused(true)}
        onBlur={() => setTimeout(() => setIsFocused(false), 200)} // Delay to allow clicking
      />
      <button className="search-icon"><img  style={{ height: 25, width: 25,marginTop:15, marginRight: 20,marginLeft:-110, }} src="https://cdn-icons-png.flaticon.com/128/2811/2811806.png"></img></button>

      {isFocused && (
        <div className="trending-dropdown">
          <div className="trending-title">
            <span className="arrow-icon">⬆</span> TRENDING SEARCHES
          </div>
          <div className="trending-tags">
            {trendingSearches.map((item, idx) => (
              <span key={idx} className="trending-tag">{item}</span>
            ))}
          </div>
        </div>
      )}
    </div>
       <div onClick={Login}>
       <img style={{height:25, width:25,marginRight:30,marginTop:25,marginLeft:-50}} src="https://cdn-icons-png.flaticon.com/128/6685/6685985.png"></img>
         </div>
         <div onClick={Cart}>
        <img
          style={{ height: 23, width: 23,marginTop:25,marginLeft:-25}}
          src="https://cdn-icons-png.flaticon.com/128/3737/3737372.png"
        />
        </div>
        <div onClick={Truck}>
        <img
          style={{ height: 23, width: 23,marginTop:25,marginLeft:10}}
          src="https://cdn-icons-png.flaticon.com/128/2801/2801785.png"/>
          </div>
      </div>
    </div>
    
  </nav>
   </div> 
  )
}

export default Header
