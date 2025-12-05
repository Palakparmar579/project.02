import React from "react";
import { useNavigate } from "react-router-dom";


 const products = [
  {
    id: 1,
    category: "Skin Care 1",
    image: "https://discoverpilgrim.com/cdn/shop/files/1_1_8e7af809-864c-4790-95e1-217a723a242c.jpg?v=1749549112&width=500",
    title: "15% Vitamin C Face Serum For Advanced Brightness (20 ml)",
    description: "Boosts Brightness • Reduces Hyperpigmentation • Protects From...",
    rating:  "★4.0",
    reviews: "(7)",
    price: "₹545.00",
    btn: "ADD TO CART",
    thumbnail:[ "https://discoverpilgrim.com/cdn/shop/files/10_-Vitamin-C-Face-Serum-_30ml_-_1500x1500_-White-Background-with-claim_1.jpg?v=1750913933&width=1000",
  "https://discoverpilgrim.com/cdn/shop/files/10_-Vitamin-C-Face-Serum-_30-Ml_-1080x1080.jpg?v=1750913927&width=1000",
  "https://discoverpilgrim.com/cdn/shop/files/10_VitaminCFaceSerum_30ml_1080x1080_What_s-in-it_08b3f6dd-2160-486f-a16e-14e99888bbaa.jpg?v=1750832604&width=1000",
  "https://discoverpilgrim.com/cdn/shop/files/10_VitaminCFaceSerum_30ml_1080x1080_Before-After_908f35f4-048c-4282-888c-cfa55dd81767.jpg?v=1750913879&width=1000",
  "https://discoverpilgrim.com/cdn/shop/files/10_VitaminCFaceSerum_30ml_1080x1080_Proven-Benefits_978af799-22a1-4930-aefe-5ecff7253757.jpg?v=1750913909&width=1000",
  "https://discoverpilgrim.com/cdn/shop/files/10_VitaminCFaceSerum_30ml_1080x1080_Clinically-Tested_b371fb60-cd4a-449f-8fbb-83396cb354fb.jpg?v=1750913891&width=1000",
],
    productCategory:"#1 IN SKINCARE",
    productTitle:"10% Vitamin C Face Serum For Daily Brightness",
    productTagline:"Discover Glowing, Brighter Skin",
    productPrice:"₹545",
    productTax:"MRP inclusive of all taxes",
    productStats:" 50,000+ people bought this product in last 30 days.",
    productRating:"⭐ 4.6",
    productRateH:"5335 Verified Reviews",
    WhyLove:"Why you'll love it",
    Glowing:"Glowing, Brighter Skin in 5 Days*",
    Percent:" 10% Vitamin C and 5% Niacinamide delivers glowing, brighter skin in 5 days.",
    Reduce:"Reduces Dark Spots in 3 Days*",
    Evens:"Evens Skin Tone",
    ActiveDes:"Description",
    
  },
  {
    id: 2,
    category: "Skin Care 2",
    image: "https://cdn.shopify.com/s/files/1/0620/1629/1045/files/AdvancedHairGrowthSerum_100ml_1080x1080_White-background-with-ingredients-_-Stamp_e89fadaa-53fa-4d5d-b9be-a8233b1afbb3.jpg?v=1720187700&width=400",
    title: "3% Redensyl + 4% Anagain Hair Growth Serum",
    description: "New Hair Growth in 28 Days • Stops Hair Loss & Hair Thinning • Non-...",
    rating: "★4.6",
    reviews: "(7)",
    price: "₹525.00",
    btn: "ADD TO CART",
  },
  {
    id: 3,
    category: "Skin Care 3",
    image: "https://discoverpilgrim.com/cdn/shop/files/White-background-_1080x1080_f53cec56-2205-4126-89a6-f6b6e4988e9f.jpg?v=1750886266&width=500",
    title: "Niacinamide 10% + Zinc 1% Serum",
    description: "Controls Sebum • Reduces Acne Marks • Evens Skin Tone",
    rating: 4.3,
    reviews: 22,
    price: "₹499.00",
    btn: "ADD TO CART",
  },
   {
    id: 4,
    category: "Skin Care 4",
    image: "https://discoverpilgrim.com/cdn/shop/files/1_12520ebf-7c88-43a3-9121-2e8c389f83f0.jpg?v=1749549911&width=500",
    title: "Squalane Glow Face Oil With Vitamin E",
    description: "Hydrates Deeply • Brightens Skin • Non-Greasy Formula",
    rating: 4.5,
    reviews: 15,
    price: "₹599.00",
    btn: "ADD TO CART",
  },
  {
    id: 5,
    category: "Hair Care 1",
    image: "https://discoverpilgrim.com/cdn/shop/files/1_50dcec13-6568-4fcb-9ff3-177d1a23ac38.jpg?v=1750917255&width=400",
    title: "Volcanic Lava Face Wash With Yugdugu & White Lotus",
    description: "Removes Impurities • Controls Oil • Refreshing Cleanse",
    rating: 4.1,
    reviews: 14,
    price: "₹275.00",
    btn: "ADD TO CART",
  },
  
  {
    id: 6,
    category: "Hair Care 2",
    image: "https://discoverpilgrim.com/cdn/shop/files/Spanish_Rosemary_Biotin_Hair_Growth_Oil_white_background.jpg?v=1752497751&width=400",
    title: "Sulfate-Free Body Mist With French Red Vine",
    description: "Long Lasting Fragrance • Refreshing & Gentle • Non-Sticky",
    rating: 4.7,
    reviews: 10,
    price: "₹350.00",
    btn: "ADD TO CART",
  },
  {
    id: 7,
    category: "Hair Care 3",
    image: "https://discoverpilgrim.com/cdn/shop/files/1_1_8e7af809-864c-4790-95e1-217a723a242c.jpg?v=1750916645&width=400",
    title: "Argan Oil Shampoo For Hair Repair & Nourishment",
    description: "Repairs Damage • Adds Shine • Sulfate-Free Formula",
    rating: 4.5,
    reviews: 19,
    price: "₹399.00",
    btn: "ADD TO CART",
  },
  {
    id: 8,
    category: "Hair Care 4",
    image: "https://discoverpilgrim.com/cdn/shop/files/Patua_Anti-grey_Hair_Serum_1080x1080_Product-Image-with-Ingredients_1.jpg?v=1750914315&width=400",
    title: "Hair Growth Serum With Biotin & Caffeine",
    description: "Stimulates Roots • Reduces Hair Fall • Nourishes Scalp",
    rating: 4.6,
    reviews: 17,
    price: "₹445.00",
    btn: "ADD TO CART",
  },
  {
    id: 9,
    category: "Makeup 1",
    image: "https://cdn.shopify.com/s/files/1/0620/1629/1045/files/Blushin-Nude-Liquid-Lipstick-Listing-Images-1080x1080-1_0572e781-2299-4b59-a4e4-fde44e5b0e8c.jpg?v=1705038525&width=400",
    title: "Keratin Hair Mask With Camellia",
    description: "Deep Conditioning • Reduces Frizz • Smooth Finish",
    rating: 4.4,
    reviews: 13,
    price: "₹475.00",
    btn: "ADD TO CART",
  },
  {
    id: 10,
    category: "Makeup 2",
    image: "https://cdn.shopify.com/s/files/1/0620/1629/1045/files/Honey-Glow-BB-Cream-Listing-Images-1080x1080-1.jpg?v=1704526403&width=400",
    title: "SPF 50 PA+++ Matte Sunscreen With Chamomile",
    description: "UVA/UVB Protection • Matte Finish • Lightweight Formula",
    rating: 4.2,
    reviews: 25,
    price: "₹599.00",
    btn: "ADD TO CART",
  },
  {
    id: 11,
    category: "Makeup 3",
    image: "https://cdn.shopify.com/s/files/1/0620/1629/1045/files/ClassicNude1.jpg?v=1706187014&width=400",
    title: "Shea Butter Lip Balm With SPF",
    description: "Moisturizes Lips • Heals Cracks • Sun Protection",
    rating: 4.6,
    reviews: 18,
    price: "₹199.00",
    btn: "ADD TO CART",
  },
   {
    id: 12,
    category: "Makeup 4",
    image: "https://discoverpilgrim.com/cdn/shop/files/BlushDuoFlamencoPink1.png?v=1725889619&width=400",
    title: "Shea Butter Lip Balm With SPF",
    description: "Moisturizes Lips • Heals Cracks • Sun Protection",
    rating: 4.6,
    reviews: 18,
    price: "₹199.00",
    btn: "ADD TO CART",
  },
  {
    id: 13,
    category: "Face 1",
    image: "https://discoverpilgrim.com/cdn/shop/files/1_52e7d395-341b-437f-af70-8dceee20ecce.jpg?v=1745321752&width=500",
    title: "Retinol Night Cream For Fine Lines",
    description: "Reduces Wrinkles • Firms Skin • Overnight Hydration",
    rating: 4.3,
    reviews: 16,
    price: "₹645.00",
    btn: "ADD TO CART",
  },
  {
    id: 14,
    category: "Face 2",
    image: "https://discoverpilgrim.com/cdn/shop/files/1_12520ebf-7c88-43a3-9121-2e8c389f83f0.jpg?v=1749549911&width=1000",
    title: "Tea Tree Scalp Scrub For Dandruff & Itch Relief",
    description: "Soothes Scalp • Reduces Dandruff • Refreshes Roots",
    rating: 4.5,
    reviews: 11,
    price: "₹325.00",
    btn: "ADD TO CART",
  },
];
const HomePage = () => {
  const navigate = useNavigate();

  const ViewBtn=()=>{
  navigate("/Men")
}

  const handelNavigate = (item) => {
    navigate('/details',{state:item})
  };
  const AToC = () => {
    navigate("/AddToCart")
  }; 

 
  
    
  
const skinCareData = products
  .filter(product => product.category === "Skin Care 1")
  

  .map(product => ({
    title: product.title,
    description:product.description,
    price: product.price,
    size: product.size,
    rating: product.rating,
    image: product.image,
    reviews: product.reviews,
    btn:product.btn
  }));

const skinCare1Data = products
  .filter(product => product.category === "Skin Care 2")
  

  .map(product => ({
    title: product.title,
    description:product.description,
    price: product.price,
    size: product.size,
    rating: product.rating,
    image: product.image,
    reviews: product.reviews,
    btn:product.btn
  }));
  const skinCare2Data = products
 .filter(product => product.category === "Skin Care 3")
  

  .map(product => ({
    title: product.title,
    description:product.description,
    price: product.price,
    size: product.size,
    rating: product.rating,
    image: product.image,
    reviews: product.reviews,
    btn:product.btn
  }));

  const skinCare4Data = products
  .filter(product => product.category === "Skin Care 4")
  

  .map(product => ({
    title: product.title,
    description:product.description,
    price: product.price,
    size: product.size,
    rating: product.rating,
    image: product.image,
    reviews: product.reviews,
    btn:product.btn
  }));

  const hairCareData = products
  .filter(product => product.category === "Hair Care 1")
  

  .map(product => ({
    title: product.title,
    description:product.description,
    price: product.price,
    size: product.size,
    rating: product.rating,
    image: product.image,
    reviews: product.reviews,
    btn:product.btn
  }));

const hairCare1Data = products
  .filter(product => product.category === "Hair Care 2")
  

  .map(product => ({
    title: product.title,
    description:product.description,
    price: product.price,
    size: product.size,
    rating: product.rating,
    image: product.image,
    reviews: product.reviews,
    btn:product.btn
  }));
  const hairCare2Data = products
 .filter(product => product.category === "Hair Care 3")
  

  .map(product => ({
    title: product.title,
    description:product.description,
    price: product.price,
    size: product.size,
    rating: product.rating,
    image: product.image,
    reviews: product.reviews,
    btn:product.btn
  }));
  const hairCare4Data = products.filter(product => product.category === "Hair Care 4")
  

  .map(product => ({
    title: product.title,
    description:product.description,
    price: product.price,
    size: product.size,
    rating: product.rating,
    image: product.image,
    reviews: product.reviews,
    btn:product.btn
  }));
  const MakeupData = products
  .filter(product => product.category === "Makeup 1")
  

  .map(product => ({
    title: product.title,
    description:product.description,
    price: product.price,
    size: product.size,
    rating: product.rating,
    image: product.image,
    reviews: product.reviews,
    btn:product.btn
  }));

const Makeup1Data = products
  .filter(product => product.category === "Makeup 2")
  

  .map(product => ({
    title: product.title,
    description:product.description,
    price: product.price,
    size: product.size,
    rating: product.rating,
    image: product.image,
    reviews: product.reviews,
    btn:product.btn
  }));
  const Makeup2Data = products
 .filter(product => product.category === "Makeup 3")
  

  .map(product => ({
    title: product.title,
    description:product.description,
    price: product.price,
    size: product.size,
    rating: product.rating,
    image: product.image,
    reviews: product.reviews,
    btn:product.btn
  }));

  const Makeup3Data = products.filter(product => product.category === "Makeup 4")
  

  .map(product => ({
    title: product.title,
    description:product.description,
    price: product.price,
    size: product.size,
    rating: product.rating,
    image: product.image,
    reviews: product.reviews,
    btn:product.btn
  }));

  const FaceData = products.filter(product => product.category === "Face 1")
  

  .map(product => ({
    title: product.title,
    description:product.description,
    price: product.price,
    size: product.size,
    rating: product.rating,
    image: product.image,
    reviews: product.reviews,
    btn:product.btn
  }));

const Face1Data = products
  .filter(product => product.category === "Face 2")
  

  .map(product => ({
    title: product.title,
    description:product.description,
    price: product.price,
    size: product.size,
    rating: product.rating,
    image: product.image,
    reviews: product.reviews,
    btn:product.btn
  }));
  

  return (
    <div>
      <div className="out-row">
      {skinCareData.map(item => (
        <>
          
             
           <div className="card-out" onClick={()=>handelNavigate(item)}>

          
             
             <img style={{ height:280,marginBottom:10}} className="" src={item.image}></img>
            <h5 className="out-title" >{item.title}</h5>
             <p className="out-description">{item.description}</p> 
             <div className="RR">
             <button type="button" className="out-ratingBtn">
            {item.rating}
          </button>
          
          <p className="out-reviews">{item.reviews}</p>
          </div>
          <p className="out-price">{item.price}</p>
          
          <button onClick={AToC} type="button" className="out-addBtn">
             {item.btn}
            </button>
          
          </div>
          </>
        
      ))}
          
        
        
     
          
             {skinCare1Data.map(item => (
        <>
           <div className="card-out" onClick={()=>handelNavigate(item)}>

          
             
             <img style={{ height:280,marginBottom:10}} className="" src={item.image}></img>
            <h5 className="out-title" >{item.title}</h5>
             <p className="out-description">{item.description}</p> 
             <div className="RR">
             <button type="button" className="out-ratingBtn">
            {item.rating}
          </button>
          
          <p className="out-reviews">{item.reviews}</p>
          </div>
          <p className="out-price">{item.price}</p>

         <button onClick={AToC} type="button" className="out-addBtn">
             {item.btn}
            </button>
          </div>
          
          </>
        
      ))}
          
       
     
          
             {skinCare2Data.map(item => (
        <>
           <div className="card-out" onClick={()=>handelNavigate(item)}>

          
             
             <img style={{ height:300,width:280,marginBottom:10}} className="" src={item.image}></img>
            <h5 className="out-title" >{item.title}</h5>
             <p className="out-description">{item.description}</p> 
             <div className="RR">
             <button type="button" className="out-ratingBtn">
            {item.rating}
          </button>
          
          <p className="out-reviews">{item.reviews}</p>
          </div>
          <p className="out-price">{item.price}</p>
          
          <button onClick={AToC} type="button" className="out-addBtn">
             {item.btn}
            </button>
          

          </div>
         
         
        </>
        
      ))}
      {skinCare4Data.map(item => (
        <>
          
             
           <div className="card-out" onClick={()=>handelNavigate(item)}>

          
             
             <img style={{ height:280,marginBottom:10}} className="" src={item.image}></img>
            <h5 className="out-title" >{item.title}</h5>
             <p className="out-description">{item.description}</p> 
             <div className="RR">
             <button type="button" className="out-ratingBtn">
            {item.rating}
          </button>
          
          <p className="out-reviews">{item.reviews}</p>
          </div>
          <p className="out-price">{item.price}</p>
         
          <button onClick={AToC} type="button" className="out-addBtn">
             {item.btn}
            </button>
          

          </div>
          </>
        
      ))}
       
       </div>
       <div onClick={ViewBtn}>
       <h6 className="viewHeading">VIEW ALL ➜</h6>
        </div>  


    {/*Hair care  */}

          <div className="out-row">
      {hairCareData.map(item => (
        <>
          
             
           <div className="card-out" onClick={()=>handelNavigate(item)}>

          
             
             <img style={{ height:280,marginBottom:10}} className="" src={item.image}></img>
            <h5 className="out-title" >{item.title}</h5>
             <p className="out-description">{item.description}</p> 
             <div className="RR">
             <button type="button" className="out-ratingBtn">
            {item.rating}
          </button>
          
          <p className="out-reviews">{item.reviews}</p>
          </div>
          <p className="out-price">{item.price}</p>
        
         <button onClick={AToC} type="button" className="out-addBtn">
             {item.btn}
            </button>
          

          </div>
          </>
        
      ))}
          
        
        
     
          
             {hairCare1Data.map(item => (
        <>
           <div className="card-out" onClick={()=>handelNavigate(item)}>

          
             
             <img style={{ height:280,marginBottom:10}} className="" src={item.image}></img>
            <h5 className="out-title" >{item.title}</h5>
             <p className="out-description">{item.description}</p> 
             <div className="RR">
             <button type="button" className="out-ratingBtn">
            {item.rating}
          </button>
          
          <p className="out-reviews">{item.reviews}</p>
          </div>
          <p className="out-price">{item.price}</p>
          
          <button onClick={AToC} type="button" className="out-addBtn">
             {item.btn}
            </button>
          

          </div>
          </>
        
      ))}
          
       
     
          
             {hairCare2Data.map(item => (
        <>
           <div className="card-out" onClick={()=>handelNavigate(item)}>

          
             
             <img style={{ height:280,width:280,marginBottom:10}} className="" src={item.image}></img>
            <h5 className="out-title" >{item.title}</h5>
             <p className="out-description">{item.description}</p> 
             <div className="RR">
             <button type="button" className="out-ratingBtn">
            {item.rating}
          </button>
          
          <p className="out-reviews">{item.reviews}</p>
          </div>
          <p className="out-price">{item.price}</p>
         
          <button onClick={AToC} type="button" className="out-addBtn">
             {item.btn}
            </button>
          

          </div>
         
         
        </>
        
      ))}
      {hairCare4Data.map(item => (
        <>
          
             
           <div className="card-out" onClick={()=>handelNavigate(item)}>

          
             
             <img style={{ height:280,marginBottom:10}} className="" src={item.image}></img>
            <h5 className="out-title" >{item.title}</h5>
             <p className="out-description">{item.description}</p> 
             <div className="RR">
             <button type="button" className="out-ratingBtn">
            {item.rating}
          </button>
          
          <p className="out-reviews">{item.reviews}</p>
          </div>
          <p className="out-price">{item.price}</p>
          
         <button onClick={AToC} type="button" className="out-addBtn">
             {item.btn}
            </button>
          

          </div>
          </>
        
      ))}
       
       </div>
       <div onClick={ViewBtn}>
       <h6 className="viewHeading">VIEW ALL ➜</h6>
        </div>    


            <h6 className="Skincare-info">SKINCARE INFUSED</h6>
            <h1 className="Makeup-heading">Makeup</h1>
              <div className="out-row">
                
      {MakeupData.map(item => (
        <>
          
             
           <div className="card-out" onClick={()=>handelNavigate(item)}>

          
             
             <img style={{ height:280,marginBottom:10}} className="" src={item.image}></img>
            <h5 className="out-title" >{item.title}</h5>
             <p className="out-description">{item.description}</p> 
             <div className="RR">
             <button type="button" className="out-ratingBtn">
            {item.rating}
          </button>
          
          <p className="out-reviews">{item.reviews}</p>
          </div>
          <p className="out-price">{item.price}</p>
         
         <button onClick={AToC} type="button" className="out-addBtn">
             {item.btn}
            </button>
          

          </div>
          </>
        
      ))}
          
        
        
     
          
             {Makeup1Data.map(item => (
        <>
           <div className="card-out" onClick={()=>handelNavigate(item)}>

          
             
             <img style={{ height:280,marginBottom:10}} className="" src={item.image}></img>
            <h5 className="out-title" >{item.title}</h5>
             <p className="out-description">{item.description}</p> 
             <div className="RR">
             <button type="button" className="out-ratingBtn">
            {item.rating}
          </button>
          
          <p className="out-reviews">{item.reviews}</p>
          </div>
          <p className="out-price">{item.price}</p>
        <button onClick={AToC} type="button" className="out-addBtn">
             {item.btn}
            </button>

          </div>
          </>
        
      ))}
          
       
     
          
             {Makeup2Data.map(item => (
        <>
           <div className="card-out" onClick={()=>handelNavigate(item)}>

          
             
             <img style={{ height:280,width:280,marginBottom:10}} className="" src={item.image}></img>
            <h5 className="out-title" >{item.title}</h5>
             <p className="out-description">{item.description}</p> 
             <div className="RR">
             <button type="button" className="out-ratingBtn">
            {item.rating}
          </button>
          
          <p className="out-reviews">{item.reviews}</p>
          </div>
          <p className="out-price">{item.price}</p>
          
         <button onClick={AToC} type="button" className="out-addBtn">
             {item.btn}
            </button>
          </div>

          
         
         
        </>
        
      ))}
      {Makeup3Data.map(item => (
        <>
          
             
           <div className="card-out" onClick={()=>handelNavigate(item)}>

          
             
             <img style={{ height:280,marginBottom:10}} className="" src={item.image}></img>
            <h5 className="out-title" >{item.title}</h5>
             <p className="out-description">{item.description}</p> 
             <div className="RR">
             <button type="button" className="out-ratingBtn">
            {item.rating}
          </button>
          
          <p className="out-reviews">{item.reviews}</p>
          </div>
          <p className="out-price">{item.price}</p>
        
          <button onClick={AToC} type="button" className="out-addBtn">
             {item.btn}
            </button>
          

          </div>
          </>
        
      ))}
       
       </div>
       <div onClick={ViewBtn}>
       <h6 className="viewHeading">VIEW ALL ➜</h6>
        </div>    
  
 <h1 style={{marginTop:50}}>⚡Lightning Deals⚡</h1>
  <div className="out-rowFace">
      {FaceData.map(item => (
        <>
          
             
           <div className="card-out" onClick={()=>handelNavigate(item)}>

          
             
             <img style={{ height:280,marginBottom:10}} className="" src={item.image}></img>
            <h5 className="out-title" >{item.title}</h5>
             <p className="out-description">{item.description}</p> 
             <div className="RR">
             <button type="button" className="out-ratingBtn">
            {item.rating}
          </button>
          
          <p className="out-reviews">{item.reviews}</p>
          </div>
          <p className="out-price">{item.price}</p>
         
          <button onClick={AToC} type="button" className="out-addBtn">
             {item.btn}
            </button>
          </div>
          
          </>
        
      ))}
          
        
        
     
          
             {Face1Data.map(item => (
        <>
           <div className="card-out" onClick={()=>handelNavigate(item)}>

          
             
             <img style={{ height:280,marginBottom:10}} className="" src={item.image}></img>
            <h5 className="out-title" >{item.title}</h5>
             <p className="out-description">{item.description}</p> 
             <div className="RR">
             <button type="button" className="out-ratingBtn">
            {item.rating}
          </button>
          
          <p className="out-reviews">{item.reviews}</p>
          </div>
          <p className="out-price">{item.price}</p>
          
         <button onClick={AToC} type="button" className="out-addBtn">
             {item.btn}
            </button>
          
          </div>
          </>
        
      ))}
          </div>
    </div>
   

  );
};

export default HomePage;
