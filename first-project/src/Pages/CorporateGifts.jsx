import React from 'react'

const CorporateGifts = () => {
  return (
    <div>
        <img style={{height:450,width:1270}} className='corporate-img' src="https://discoverpilgrim.com/cdn/shop/files/Gifting-Collection-Banner-1920x720.jpg?v=1750917539&width=2000"></img>
        <h1 className='Curated-head'>Gift The World's Best Beauty Secrets</h1>
        <div className='salon-container'>
           
                <img style={{marginLeft:100}} className='Curated-card' src="https://discoverpilgrim.com/cdn/shop/files/Corporate_Gifting_THOUGHTFULLY_CURATED.jpg?v=1750883560&width=800"></img>
                
           
            
                <img  className='Curated-card'src="https://discoverpilgrim.com/cdn/shop/files/Corporate_Gifting_PERFECTLY_CUSTOMISED.jpg?v=1750883567&width=800"></img>
                
           
                <img  className='Curated-card' src="https://discoverpilgrim.com/cdn/shop/files/Corporate_Gifting_Premium_Packaging.jpg?v=1750883555&width=800"></img>
                
           
               
               

            <div style={{height:"2px",width:"1200px",backgroundColor:"lightgrey" ,marginTop:"30px",marginLeft:"30px"}}></div>
        </div>


        <h1 className='salon-kits'>Some of our kits</h1>
        <div className='salon-container'>
            
                <img  className='salon-card' src="https://discoverpilgrim.com/cdn/shop/files/Bright-Skincare-Gift-Kit.jpg?v=1750885966&width=600"></img>
                
           
                <img  className='salon-card' src="https://discoverpilgrim.com/cdn/shop/files/Silky-Hair-Essentials-Gift-Kit.jpg?v=1750886003&width=600"></img>
               
           
                <img  className='salon-card' src="https://discoverpilgrim.com/cdn/shop/files/Detan-_-Soft-Glow-Gift-Kit.jpg?v=1750884384&width=600"></img>
                
            
                <img  className='salon-card' src="https://discoverpilgrim.com/cdn/shop/files/Destress-Luxury-Night-Skincare-Kit.jpg?v=1750885991&width=600"></img>
                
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
    <div className='Curated-Gifting'>
       
       <img className='professional-img' style={{height:450,width:470,marginLeft:170}} src="https://discoverpilgrim.com/cdn/shop/files/Corporate_Gifting_2_images-1400x1400.jpg?v=1750883574&width=1000"></img>
       <div className='Curated-items'>
       <h2 className='Curated-heading'>Curated Gifting Collection</h2>
       <p className='Curated-para'>At Pilgrim, we specialize in curating the perfect corporate gifting experiences that go beyond mere gestures of appreciation. Our mission is to help you deepen meaningful connections with your clients and colleagues through thoughtfully curated beauty gift kits.</p>
       </div>
       </div>
       <div className='main-Curated'>
       <img className='professional-promise' src="https://discoverpilgrim.com/cdn/shop/files/tinified-New-Pilgrim-Code_1.png?v=1695476325&width=1000"></img>
       <div className="promise-heading">
       <h3 style={{marginLeft:"140px",marginBottom:"30px"}}>Our Promise</h3>
       <p>Pilgrim is "Clean Compatible". Not just free of harmful and toxic chemicals but uses only those ingredients that either enhance the health of our hair & skin or support the effectiveness of formulations.</p>
    </div>
    </div>
    <img style={{height:"350px",width:"1270px"}} src="https://discoverpilgrim.com/cdn/shop/files/Influencers-Homepage-Banner-1920x520._v2.jpg?v=1750872646&width=2000"></img>
    </div>
  )
}

export default CorporateGifts