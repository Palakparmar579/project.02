import React from 'react'
import { useNavigate } from "react-router-dom";
import Privacy from '../Pages/Privacy';
const Footer = () => {
  const navigate=useNavigate()
  
   const Track=()=>{
    navigate("/InnerTruck")
  }

   const AboutUs=()=>{
    navigate("/AboutUs")
  }

   const Contact=()=>{
    navigate("/Contact")
  }

   const FAQ=()=>{
    navigate("/FAQ")
  }

   const Gifting=()=>{
    navigate("/CorporateGifts")
  }

   const Privacy=()=>{
    navigate("/Privacy")
   }
    const Terms=()=>{
    navigate("/Terms")
   }
    const Shirts=()=>{
    navigate("/PilgrimShirts")
   }
  return (
    <div>
        <div className="footer">
  <div className="footer-items">
    <div className="footer-icons">
      <img
        className="f-icon"
        style={{ height: 25, width: 25, marginRight: 10 }}
        src="https://cdn-icons-png.flaticon.com/128/3670/3670124.png"
      />
      <img
        className="f-icon"
        style={{ height: 25, width: 25, marginRight: 10 }}
        src="https://cdn-icons-png.flaticon.com/128/3670/3670127.png"
      />
      <img
        className="f-icon"
        style={{ height: 25, width: 25, marginRight: 10 }}
        src="https://cdn-icons-png.flaticon.com/128/4138/4138124.png"
      />
      <img
        className="f-icon"
        style={{ height: 25, width: 25 }}
        src="https://cdn-icons-png.flaticon.com/128/4494/4494497.png"
      />
    </div>
    <div className="list">
      <div onClick={Track}>
      <p className="footer-para">Track Your Order</p>
      </div>
      <div onClick={AboutUs}>
      <p className="footer-para">About Us</p>
      </div>
      <div onClick={Contact}>
      <p className="footer-para">Contact</p>
      </div>
      <div onClick={FAQ}>
      <p className="footer-para">NEWS FAQ</p>
      </div>
      <div onClick={Gifting}>
      <p className="footer-para">Corporate Gifting</p>
      </div>
    </div>
  </div>
  <div className="line"></div>
  <div className="footer-items">
    <h6 className="copyright">Copyright © 2024 IKO. All rights reserved.</h6>
    <div className="list">
      <div onClick={Privacy}>
      <p className="footer-para">Privacy policy</p>
      </div>
      <div onClick={Terms}>
      <p className="footer-para">Terms and Condition</p>
      </div>
      <div onClick={Shirts}>
      <p className="footer-para">Pilgrim T-shirts</p>
      </div>
    </div>
  </div>
</div>

     
    </div>
  )
}

export default Footer
