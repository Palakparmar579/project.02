import React, { useState } from 'react';

const InnerTruck = () => {
  const [searchBy, setSearchBy] = useState('order');
  return (
    <div>
      <div className='alert'>
      <p className='track-alert'>⚠️ Note: Stay alert for any suspicious calls or messages. We never offer gifts or ask for payments through unofficial links, phone calls or WhatsApp.</p>
      </div>
      <p className='track-para1'>Home<span className='track-para2'>/Track my order</span></p>
       <img  style={{height:420,width:850,marginLeft:250,marginTop:30}}src="https://cdn.shopify.com/s/files/1/0620/1629/1045/files/TrackingOrder_AppHomepageBanner_1000x570px.gif?v=1749119160"></img>
       <h2 className='track-heading'>Track your order</h2>
       <div className="tracker-container">
      <label className="search-by-label">Search By:</label>
      <div className="radio-group">
        <label className="radio-label">
          <input
            type="radio"
            checked={searchBy === 'order'}
            onChange={() => setSearchBy('order')}
          />
           <span className="custom-radio"></span>
          Order ID/No
        </label>
        <label className="radio-label">
          <input
            type="radio"
            checked={searchBy === 'tracking'}
            onChange={() => setSearchBy('tracking')}
          />
          <span className="custom-radio"></span>
          Tracking ID/AWB
        </label>
        </div>
      <div className="input-group">
        <input
          type="text"
          placeholder={`Enter Your ${searchBy === 'order' ? 'Order ID/No' : 'Tracking ID/AWB'}`}
          className="input-box"
        />
        <button className="track-button">Track Your Order</button>
      </div>
      <p className="status-text">Check current status of your shipment.</p>
    </div>
    </div>
  )
}

export default InnerTruck
