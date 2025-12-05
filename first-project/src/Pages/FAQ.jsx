import React, { useState } from 'react';

const faqData = [
  "Who is Pilgrim? / Who are we?",
  "What do we believe in?",
  "What services do we provide?",
  "What are the cities we are available in?"
];

const FAQ= () => {
  const [openIndex, setOpenIndex] = useState(null);

  const toggleAnswer = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div>
    <div className="interflora-container">
      <div className="sidebar">
        <ul>
          <li className="active"><span>❓</span> About Pilgrim.in</li>
          <li><span>🚫</span> Cancellation</li>
          <li><span>📍</span> Order Tracking and Delivery</li>
          <li><span>🔁</span> Replacements, Returns and Refunds</li>
          <li><span>💳</span> Payment</li>
          <li><span>📋</span> Ordering at Pilgrim.in</li>
        </ul>
        <div className="contact-support">
  <p>Didn’t find your answer?</p>
  <button className="contact-btn">CONTACT CUSTOMER SERVICE</button>
</div>
      </div>

      <div className="content-FAQ">
        <h2>About Pilgrim.in</h2>
        {faqData.map((question, index) => (
          <div className="faq-item" key={index}>
            <div className="question" onClick={() => toggleAnswer(index)}>
              <span>{question}</span>
              <span className="plus-icon">{openIndex === index ? '−' : '+'}</span>
            </div>
            {openIndex === index && (
              <div className="answer">
                <p>To sustain a dream that was born decades ago is no easy feat. Yet here we are. Originally founded in 1923, Interflora proved to be the world’s leading and largest floral gifting and decor brand with a broad network of floral designers in over 100 countries.</p>
             <p>Working in close quarters with over 200 flower farms and their skilled farmers, we provide a mindful and astounding floral experience that leaves a mark of excellence. From sourcing, and designing to decorating, we look after everything: </p>
              <li>- Boutique flower bouquets, luxury hampers - online </li>
              <li> End-to-end floral design & decor solutions for events.</li>
             <br></br><p>We are currently available in these cities :</p>
             <p>Mumbai
Delhi NCR,
Bangalore,
Pune,
Hyderabad,
Kolkata,
Chennai, 
Jaipur,
Lucknow,
Chandigarh,
Ahmedabad,
Patna,
Ludhia,
Kanpur,
Jalandar,
Vadodara,
Dehradun,
Bhubaneshwar,
Indore </p>
              </div>
              
            )}
          </div>
        ))}
      </div>
     </div>
         <h2
    style={{
      marginTop: 50,
      fontSize: 25,
      fontWeight: 700,
      fontFamily: 'Georgia, "Times New Roman", Times, serif',
      textAlign: "center"
    }}
  >
    Recently Viewed Products
  </h2>
  <div className="flower">
    <div className="flowerY">
      <img
        style={{ height: 280, width: 275, borderRadius: 10 }}
        src="https://discoverpilgrim.com/cdn/shop/files/Squalane_Glow_Moisturizer_1080x1080_White-background-with-Stamp.jpg?v=1750910040&width=400"
      />
      <p
        style={{
          marginLeft: 20,
          color: "#9796a1",
          marginTop: 10,
          fontSize: 15,
          fontWeight: 500
        }}
      >
      Squalane Glow Moisturizer  
      </p>
      <h6 style={{ marginLeft: -180, marginTop: "-12px" ,fontSize:20}}>₹ 1495</h6>
      <div className="text">
        <div className="text1">
          <p
            style={{
              marginLeft: 20,
              color: "#9796a1",
              fontSize: 12,
              fontWeight: 500
            }}
          >
            4.5 ⭐ (108)
          </p>
        </div>

        <div className="text2">
          <div className="min">
            <img
              style={{ marginBottom: 19, marginLeft: 10 }}
              src="https://res.cloudinary.com/interflora/assets/svg-icons/sameday_del_icon.svg"
            />
          </div>
          <div className="min1">
            <p
              style={{
                fontSize: 7,
                fontWeight: 700,
                color: "rgb(247, 244, 244)",
                marginLeft: 5,
                marginTop: 1
              }}
            >
              Same Day Delivery
            </p>
          </div>
        </div>
      </div>
    </div>
    <div className="flowerY">
      <img
        style={{ height: 280, width: 279, borderRadius: 10 }}
        src="https://discoverpilgrim.com/cdn/shop/files/White-background-_1080x1080_eb05f97c-b5a7-40f3-b8c9-7854f96fd7e4.jpg?v=1750886230&width=400"
      />
      <p
        style={{
          marginLeft: 20,
          color: "#9796a1",
          marginTop: 10,
          fontSize: 15,
          fontWeight: 500
        }}
      >
       Squalane Foaming Face Wash
      </p>
      <h6 style={{ marginLeft: -180, marginTop: "-12px",fontSize:20 }}>₹ 2445</h6>
      <div className="text">
        <div className="text1">
          <p
            style={{
              marginLeft: 20,
              color: "#9796a1",
              fontSize: 12,
              fontWeight: 500
            }}
          >
            4.8 ⭐ (148)
          </p>
        </div>
        <div className="text3">
          <div className="min">
            <img
              style={{ marginBottom: 11, marginLeft: 10 }}
              src="https://res.cloudinary.com/interflora/assets/svg-icons/sameday_del_icon.svg"
            />
          </div>
          <div className="min1">
            <p
              style={{
                fontSize: 10,
                fontWeight: 700,
                color: "blueviolet",
                marginLeft: 5,
                marginTop: 1
              }}
            >
              Same day delivery
            </p>
          </div>
        </div>
      </div>
    </div>
        <div className="flower1">
      <img
        style={{ height: 280, width: 280, borderRadius: 10 }}
        src="https://discoverpilgrim.com/cdn/shop/files/1_75f11fc5-5af7-4d15-a380-56598ba2d8ef.jpg?v=1750914130&width=400"
      />
      <p
        style={{
          marginLeft: 20,
          color: "#9796a1",
          marginTop: 10,
          fontSize: 15,
          fontWeight: 500
        }}
      >
       Ceramides Barrier Repair Moisturizer
      </p>
      <h6 style={{ marginLeft: -180, marginTop: "-12px",fontSize:20 }}>₹ 1695</h6>
      <div className="text">
        <div className="text1">
          <p
            style={{
              marginLeft: 20,
              color: "#9796a1",
              fontSize: 12,
              fontWeight: 500
            }}
          >
            4.5 ⭐ (178)
          </p>
        </div>
        <div className="text2">
          <div className="min">
            <img
              style={{ marginBottom: 19, marginLeft: 10 }}
              src="https://res.cloudinary.com/interflora/assets/svg-icons/90_min_del_icon.svg"
            />
          </div>
          <div className="min1">
            <p
              style={{
                fontSize: 7,
                fontWeight: 700,
                color: "rgb(247, 244, 244)",
                marginLeft: 5,
                marginTop: 1
              }}
            >
              90-min delivery
            </p>
          </div>
        </div>
      </div>
    </div>
  </div>
    </div>
  );
};

export default FAQ;