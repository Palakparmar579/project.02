import React from 'react'
import { useNavigate } from "react-router-dom";

const Cart = () => {
   const navigate=useNavigate()
    const Login=()=>{
    navigate("/LoginIcon")
  }
  return (
    <div>
      <div className="empty-cart-container">
      <div className="left-section">
        <img
          src="https://res.cloudinary.com/interflora/raw/upload/assets/svg-icons/empty-cart-new.svg" // sample illustration, replace with yours
          alt="Empty cart"
          className="cart-illustration"
        />
      </div>
      
      <div className="right-section">
        <div className="cart-card">
          <h5 className='Gift'>
            Your <span className="highlight">Gift Box</span> Looks Empty!
          </h5>
          <p className="subheading">Let's fill it up! Shall we?</p>
          <p className="info-text">
            Can't see the items in your cart? Try logging in.
            <div onClick={Login}>
            <button className="login-button">Log In</button>
            </div>
          </p>
          <hr />

          <div className="browse-header">
            <span>Browse Collections</span>
            <a href="/" className="go-home">Go to Home</a>
          </div>

          <div className="collections">
            <div className="collection-list">
              <img  style={{height:100,width:100}} src="https://discoverpilgrim.com/cdn/shop/files/1_1.jpg?v=1750914640&width=500" alt="Birthday" />
              <p>Face Serum</p>
            </div>
            <div className="collection-list">
              <img  style={{height:100,width:100}}src="https://discoverpilgrim.com/cdn/shop/files/1_107f9262-c14a-449d-99e1-929d5229a0b6.jpg?v=1750915998&width=800" alt="Same Day" />
              <p>Shampoo</p>
            </div>
            <div className="collection-list">
              <img style={{height:100,width:100}} src="https://discoverpilgrim.com/cdn/shop/files/1_a01200f3-a086-41db-b8c0-0207e7b8edfc.jpg?v=1750917796&width=400" alt="Gift Hampers" />
              <p>kits</p>
            </div>
          </div>
        </div>
      </div>
    </div>

    </div>
  )
}

export default Cart
