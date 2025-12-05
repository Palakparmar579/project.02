import React from 'react'

const Salon = () => {
  return (
    <div>
        <img style={{height:450}} className='salon-img' src="https://discoverpilgrim.com/cdn/shop/collections/JenniferMainKV_-GlowMoisturizer-_CollectionBanner_1920x720px.jpg?v=1734009441&width=1800"></img>
        <h1 className='salon-heading'>Our Products</h1>
        <div className='salon-container'>
           
                <img className='salon-card' src="https://discoverpilgrim.com/cdn/shop/files/salon-professional-range-listing-_1080x1700_-10.jpg?v=1750915630&width=600"></img>
                
           
            
                <img  className='salon-card'src="https://discoverpilgrim.com/cdn/shop/files/salon-professional-range-listing-_1080x1700_-9.jpg?v=1750915589&width=600"></img>
                
           
                <img  className='salon-card' src="https://discoverpilgrim.com/cdn/shop/files/salon-professional-range-listing-_1080x1700_.jpg-7_1.jpg?v=1750915763&width=600"></img>
                
           
                <img  className='salon-card' src="https://discoverpilgrim.com/cdn/shop/files/salon-professional-range-listing-_1080x1700_-8.jpg?v=1750915613&width=600"></img>
               

            <div style={{height:"2px",width:"1200px",backgroundColor:"lightgrey" ,marginTop:"30px",marginLeft:"30px"}}></div>
        </div>


        <h1 className='salon-kits'>Our Kits</h1>
        <div className='salon-container'>
            
                <img  className='salon-card' src="https://discoverpilgrim.com/cdn/shop/files/salon-professional-range-listing-_1080x1700_-1.jpg?v=1750915600&width=600"></img>
                
           
                <img  className='salon-card' src="https://discoverpilgrim.com/cdn/shop/files/salon-professional-range-listing-_1080x1700_-2.jpg?v=1750915608&width=600"></img>
               
           
                <img  className='salon-card' src="https://discoverpilgrim.com/cdn/shop/files/salon-professional-range-listing-_1080x1700_-3.jpg?v=1750915595&width=600"></img>
                
            
                <img  className='salon-card' src="https://discoverpilgrim.com/cdn/shop/files/salon-professional-range-listing-_1080x1700_-4.jpg?v=1750915619&width=600"></img>
                
            </div>
            <div style={{height:"2px",width:"1200px",backgroundColor:"lightgrey" ,marginTop:"30px",marginLeft:"30px"}}></div>

            <h1>Get a call back</h1>
            <div className='callback'>
            <label className='Label-callback'>Name*</label>
            <br></br>
            <input className='input-callback' type="text" placeholder=''></input>
            <br></br>
             <label className='Label-callback'>Mobile Number*</label>
            <br></br>
            <input className='input-callback' type="text" placeholder=''></input>
            <br></br>
             <label className='Label-callback'>Email*</label>
            <br></br>
            <input className='input-callback' type="text" placeholder=''></input>
            <br></br>
             <label className='Label-callback'>Salon Name</label>
            <br></br>
            <input className='input-callback' type="text" placeholder=''></input>
            <br></br>
             <label className='Label-callback'>City *</label>
            <br></br>
            <input className='input-callback' type="text" placeholder=''></input>
             
            <br></br>
            <input className='input-callback1' type="text" placeholder='Any message (Optional)'></input>
            
            <br></br>
            <button className='callback-btn'>Submit</button>
    </div>
       <img className='professional-img' src="https://discoverpilgrim.com/cdn/shop/files/SALON-PROFESSIONAL-HAIRCARE-HOMEPAGE-BANNER-_1920X520_-2.jpg?v=1750915751&width=2000"></img>
       <div className='main-professional'>
       <img className='professional-promise' src="https://discoverpilgrim.com/cdn/shop/files/New-Pilgrim-Code-Teal-2_1_94603c48-3615-4c16-8f98-5f4894d14abd.png?v=1738752011&width=1000"></img>
       <div className="promise-heading">
       <h3 style={{marginLeft:"140px",marginBottom:"30px"}}>Our Promise</h3>
       <p>Pilgrim is "Clean Compatible". Not just free of harmful and toxic chemicals but uses only those ingredients that either enhance the health of our hair & skin or support the effectiveness of formulations.</p>
    </div>
    </div>
    <img style={{height:"350px",width:"1270px"}} src="https://discoverpilgrim.com/cdn/shop/files/Influencers-Website-Banner-Desktop-Size_d07f8249-21ed-4429-9896-74b3f2319379.jpg?v=1750915696&width=2000"></img>
    </div>
  )
}

export default Salon