import React from 'react'

const Map = () => {
  return (
    <div>
      <div className="map-container">
    <div className="row7">
      <div className="a7">
        <iframe
          style={{ marginRight: 20, width: 650, height: 340 }}
          src="https://www.google.com/maps/embed?pb=!1m14!1m12!1m3!1d54056.1206374895!2d76.49735894149167!3d32.13659943000997!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!5e0!3m2!1sen!2sin!4v1722082223733!5m2!1sen!2sin"
          allowFullScreen=""
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      </div>
      <div className="ab7">
        <form>
          <h3 className="head3">PLACE THE ORDER</h3>
          <br />
          <br />
          <input type="text" placeholder="Enter first name" />
          <br />
          <br />
          <input type="text" placeholder="Enter last name" />
          <br />
          <br />
          <input type="email" placeholder="Email" />
          <br />
          <br />
          <input type="radio" name="g1" />
          Male
          <input type="radio" name="g1" />
          Female
          <input type="radio" name="g1" />
          others
          <br />
          <br />
          <button className="btn01">Submit</button>
          <button className="btn02">Reset</button>
        </form>
      </div>
    </div>
  </div>

    </div>
  )
}

export default Map
