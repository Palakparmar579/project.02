import React from 'react'

const Contact = () => {
  return (
    <div>
     <div className="contact-section">
  <h2>Contact Us</h2>
  <p>Have a query? Need assistance? Simply reach out for answers.<br />We love staying in touch with you!</p>

  <div className="whatsapp-box">
    <div className="whatsapp-info">
       <div className="whatsapp-info1">
      <img src="https://upload.wikimedia.org/wikipedia/commons/6/6b/WhatsApp.svg" alt="WhatsApp" className="whatsapp-icon" />
    </div>
      <div>
        <h3 style={{fontSize:17,fontWeight:700}}>Fastest way to reach us.</h3>
        <p style={{fontSize:15}}>WhatsApp us at +91-(22) 3965-0381 or <strong>scan QR</strong> <span>↗</span></p>
      </div>
    </div>
    <img src="https://res.cloudinary.com/interflora/raw/upload/assets/images/qr-whatsapp-830.png" alt="QR Code" className="qr-code" />
  </div>

  <div className="contact-details">
    <div className="contact-item">
      <span className="label">Email:</span>
      <p>support@Pilgrim.in</p>
    </div>
    <div className="contact-item">
      <span className="label">Phone:</span>
      <p>+91-(22) 3965-0333<br />+91-(22) 4343-3300<br /><small>(9 AM to 10 PM IST throughout the week)</small></p>
    </div>
        <div className="contact-item">
      <span className="label">Address:</span>
      <p>Unit No. 2, A Wing,<br></br>
2nd Floor, Times Square Building,<br></br>
Andheri Kurla Road, Marol,<br></br>
Andheri East, Mumbai- 400059,<br></br>
Maharashtra</p>
    </div>
  </div>
</div>
<div className='socials-section1'>
   <div className="socials-section">
  <h3>Socials:</h3>
  <div className="social-icons">
    <a href="#" className="icon-circle"><img className="fab fa-instagram" src='https://assets-netstorage.groww.in/web-assets/billion_groww_desktop/prod/_next/static/media/twitter.2ae97e9a.svg'></img></a>
    <a href="#" className="icon-circle"><img className="fab fa-pinterest" src='https://assets-netstorage.groww.in/web-assets/billion_groww_desktop/prod/_next/static/media/instagram.18ccbecf.svg'></img></a>
    <a href="#" className="icon-circle"><img className="fab fa-facebook-f" src='https://assets-netstorage.groww.in/web-assets/billion_groww_desktop/prod/_next/static/media/facebook.efb1d349.svg'></img></a>
    <a href="#" className="icon-circle"><img className="fab fa-linkedin-in" src='https://assets-netstorage.groww.in/web-assets/billion_groww_desktop/prod/_next/static/media/linkedin.4e939aef.svg'></img></a>
  </div>
</div>
<div className='social-img'>
  <img src='https://www.interflora.in/public/svg-icons/contact-us-830.svg'></img>
</div>
</div>
    </div>
  )
}

export default Contact