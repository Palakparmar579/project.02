import React from 'react';
import './App.css';
import { BrowserRouter as Router, Routes, Route} from "react-router-dom";
import Project from './Pages/Project';
import Header from './Component/Header';
import Image1 from './Pages/Image1';
import AllProducts from './Pages/AllProducts';
import CustomerFav from './Pages/CustomerFav';
import Ingredients from './Pages/Ingredients';
import BeautyPart from './Pages/BeautyPart';
import OurPromise from './Pages/OurPromise';
import Map from './Pages/Map';
import Footer from './Component/Footer';
import Card from './Pages/Card';
import Fragnance from './Pages/Fragnance';
import Category from './Pages/Category';
import Gifting from './Pages/Gifting';
import Salon from './Pages/Salon';
import Men from './Pages/Men';
import Makeup from './Pages/Makeup';
import HairCare from './Pages/HairCare';
import LoginIcon from './Pages/LoginIcon';
import InnerTruck from './Pages/InnerTruck';
import Cart from './Pages/Cart';
import AddToCart from './Pages/AddToCart';
import AboutUs from './Pages/AboutUs';
import CorporateGifts from './Pages/CorporateGifts';
import PilgrimShits from './Pages/PilgrimShirts';
import FAQ from './Pages/FAQ';
import Terms from './Pages/Terms';
import Privacy from './Pages/Privacy';
import Contact from './Pages/Contact';
import CenterPart from './Pages/CenterPart';
import Lips from './Pages/Lips';


import Salon1 from './Pages/Salon1';
import HairMask from './Pages/HairMask'
import Moisturizer from './Pages/Moisturizer'
import Salon2 from './Pages/Salon2';
import Email from './Pages/Email';
import ProductPage from './Pages/ProductPage';
import Product1 from './Pages/Product1';
import Product2 from './Pages/Product2';
import Product3 from './Pages/Product3';
import Product4 from './Pages/Product4';
import Product5 from './Pages/Product5';
import Product6 from './Pages/Product6';
import Product7 from './Pages/Product7';
function App() {
  return (

     <Router>
     <Header/> 
      <Routes>

        /* <Route path="/" element={<CenterPart/>}/>
           <Route path="/Card" element={<Card/>}/>
           <Route path="/Salon" element={<Salon/>}/>
           <Route path="/Men" element={<Men/>}/>
           <Route path="/Gifting" element={<Gifting/>}/>
           <Route path="/Makeup" element={<Makeup/>}/>
           <Route path="/Fragnance" element={<Fragnance/>}/>
           <Route path="/LoginIcon" element={<LoginIcon/>}/>
           <Route path="/Cart" element={<Cart/>}/>
           <Route path="/InnerTruck" element={<InnerTruck/>}/>
           <Route path="/AboutUs" element={<AboutUs/>}/>
           <Route path="/Contact" element={<Contact/>}/>
           <Route path="/FAQ" element={<FAQ/>}/>
           <Route path="/CorporateGifts" element={<CorporateGifts/>}/>
           <Route path="/Privacy" element={<Privacy/>}/>
           <Route path="/Terms" element={<Terms/>}/>
           <Route path="/PilgrimShirts" element={<PilgrimShits/>}/>
           <Route path="/Card" element={<Card/>}/>
           <Route path="/Lips" element={<Lips/>}/>
           <Route path="/HairCare" element={<HairCare/>}/>
           <Route path="/HairMask" element={<HairMask/>}/>
           <Route path="/ViewAllPro" element={<Card/>}/>
           <Route path="Salon1" element={<Salon1/>}/>
           <Route path="Salon2" element={<Salon2/>}/>
           <Route path="Email" element={<Email/>}/>
           <Route path="/Moisturizer" element={<Moisturizer/>}/>
           <Route path="/ProductPage" element ={<ProductPage/>}/> 
           <Route path="/Product1" element ={<Product1/>}/> 
           <Route path="/Product2" element ={<Product2/>}/> 
           <Route path="/Product3" element ={<Product3/>}/> 
           <Route path="/Product4" element ={<Product4/>}/> 
           <Route path="/Product5" element ={<Product5/>}/> 
           <Route path="/Product6" element ={<Product6/>}/>
           <Route path="/Product7" element ={<Product7/>}/>  
        
          <Route path='/AddToCart' element={<AddToCart />} /> 

            
          
       </Routes>
    <Footer/> 
    </Router>




  );
}

export default App

