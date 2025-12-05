import React, { useState } from "react";


const AddToCart = () => {
   
   
      const handelForm=()=>{
      
     }

  const [cartItems, setCartItems] = useState([
    {
      id: 1,
      name: "Vitamin C Face Serum",
      price: 599,
      quantity: 1,
      image: "https://discoverpilgrim.com/cdn/shop/files/10_-Vitamin-C-Face-Serum-_30ml_-_1500x1500_-White-Background-with-claim_1.jpg?v=1750913933&width=1000",
      deliveryFee: 25,
    },
   
  ]);

  const handleQuantityChange = (id, type) => {
    const updatedCart = cartItems.map((item) => {
      if (item.id === id) {
        let newQuantity = item.quantity;
        if (type === "increase") newQuantity++;
        if (type === "decrease" && newQuantity > 1) newQuantity--;
        return { ...item, quantity: newQuantity };
      }
      return item;
    });
    setCartItems(updatedCart);
  };

  const handleRemoveItem = (id) => {
    const updatedCart = cartItems.filter((item) => item.id !== id);
    setCartItems(updatedCart);
  };

  const totalProducts = cartItems.reduce((acc, item) => acc + item.quantity, 0);
  const totalAmount = cartItems.reduce(
    (acc, item) => acc + item.price * item.quantity + item.deliveryFee,
    0
  );

  return (
    <div className="shopping-cart-container">
        <h2 className="cart-heading1">Shopping Cart</h2>
      <h2 className="cart-heading">
        <span className="location-icon">📍</span> Delivery to:{" "}
        {/* <span className="location-tag">Pune - 411057</span> */}
           <input
           style={{width:150,height:20,}}
          type="text"
          placeholder="Pincode/Location"   
        />
      </h2>

      <div className="cart-items">
        {cartItems.map((item) => (
          <div key={item.id} className="cart-item-card">
            <img src={item.image} alt={item.name} className="product-image" />
            <div className="item-details">
              <h3>{item.name}</h3>
              <p className="delivery">Standard Delivery - ₹{item.deliveryFee}</p>
              <p>
                Delivery available 24/7
              </p>
            
            </div>
            <div className="item-actions">
              <div className="item-price">₹{item.price * item.quantity}</div>
              <div className="quantity-controls">
                <button onClick={() => handleQuantityChange(item.id, "decrease")}>−</button>
                <span>{item.quantity}</span>
                <button onClick={() => handleQuantityChange(item.id, "increase")}>+</button>
              </div>
              <div className="action-icons">
                <button>♡</button>
                <button onClick={() => handleRemoveItem(item.id)}>🗑</button>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="cart-footer">
        <div className="footer-details">
          <p>Total Products: <strong>{totalProducts}</strong></p>
        <div className="footer-details1">
          <p>Total Amount: <strong>₹{totalAmount}</strong></p>
        </div>
        </div>
        <div onClick={handelForm}>
        <button  className="checkout-btn">PROCEED TO CHECKOUT</button>
        </div>
      </div>
    </div>
  );
};

export default AddToCart;