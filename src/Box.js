import React, { useState } from 'react'
import PricingCard from './PricingCard'
import './CategoryTabs.css'
import App from './App'
import './App.css'
import MobileDevicesAndElectronics from './MobileDevicesAndElectronics'
import { map } from 'jquery'
import FashionAndApparel from './Fashion & Apparel'
import HomeAppliances from './HomeAppliances'
import SportsShop from './SportsShop'
import Restaurant from './Restaurant'
import GeneralRetail from './GeneralRetail'
const Box = () => {
  const[showtab,setShowtab]=useState(1);
  
  const handletab=(e)=>{
    setShowtab(e);
  }
//   const pricingPlans = [
//   {
//     plan: 'Basic (Onboard)',
//     price: 'Free',
//     features: ['Standard listing', 'Basic analytics', 'Limited promotion options'],
//   },
//   {
//     plan: 'Starter',
//     price: '₹999',
//     features: ['Enhanced product showcase', 'Advanced analytics', 'Priority placement', 'Marketing support'],
//   },
//   {
//     plan: 'Enterprise',
//     price: '₹2,499',
//     features: ['Complete platform integration', 'Full marketing support', 'Lowest commission rate', 'Dedicated account manager'],
//   },
// ];
// const pricingPlans2 = [
//   {
//     plan: 'Basic (Onboard)',
//     price: 'Free',
//     features: ['Standard listing', 'Basic product showcase', 'Limited analytics'],
//   },
//   {
//     plan: 'Starter',
//     price: '₹799',
//     features: ['Enhanced product display', 'Installation service integration', 'Performance analytics'],
//   },
//   {
//     plan: 'Enterprise',
//     price: '₹1,999',
//     features: ['Complete platform integration', 'Financing option support', 'Lowest commission rate', 'Dedicated support manager'],
//   },
// ];
// const pricingPlans3=[
//    {
//     plan: 'Basic (Onboard)',
//     price: 'Free',
//     features: ['Standard product listing', 'Basic analytics', 'Limited promotion'],
//   },
//   {
//     plan: 'Starter',
//     price: '₹1,199',
//     features: ['Enhanced visual shnowcase', 'Size recommendation system', 'Advanced analytics'],
//   },
//   {
//     plan: 'Enterprise',
//     price: '₹2,999',
//     features: ['Complete digital integration', 'Virtual try-on technology', 'Lowest commission rate', 'Influencer partnership support'],
//   },
// ];
// const pricingPlans4=[
//    {
//     plan: 'Basic (Onboard)',
//     price: 'Free',
//     features: ['Standard product listing', 'Basic community features', 'Limited analytics'],
//   },
//   {
//     plan: 'Starter',
//     price: '₹899',
//     features: ['Enhanced product shnowcase', 'Local sports club integration', 'Performance tracking'],
//   },
//   {
//     plan: 'Enterprise',
//     price: '₹2,999',
//     features: ['Complete platform integration', 'Fitness Challenge support', 'Lowest commission rate', 'Community engagement tools'],
//   },
// ];
// const pricingPlans5=[
//    {
//     plan: 'Basic (Onboard)',
//     price: 'Free',
//     features: ['Standard menu listing', 'Basic order management', 'Limited analytics'],
//   },
//   {
//     plan: 'Starter',
//     price: '₹1,299',
//     features: ['Enhanced menu digitization', 'Delivery logistics support', 'Performance analytics'],
//   },
//   {
//     plan: 'Enterprise',
//     price: '₹2,999',
//     features: ['Complete platform integration', 'Fitness Challenge support', 'Lowest commission rate', 'Community engagement tools'],
//   },
// ];

// const pricingPlans6=[
//    {
//     plan: 'Basic (Onboard)',
//     price: 'Free',
//     features: ['Standard listing', 'Basic analytics', 'Community access'],
//   },
//   {
//     plan: 'Starter',
//     price: '₹2,499',
//     features: ['Enhanced product visibility', 'Marketing support', 'Priority placement','Advanced analytics'],
//   },
//   {
//     plan: 'Enterprise',
//     price: '₹9,999',
//     features: ['Complete platform integration', 'Full marketing package', 'Dedicated account manager', 'Premium support'],
//   },
// ];
let content;
if(showtab===1)
{
content=<MobileDevicesAndElectronics/>;
}
else if(showtab===2)
{
  content=<HomeAppliances/>;
}
else if(showtab===3)
{
  content=<FashionAndApparel/>
}
else if(showtab===4)
{
  content=<SportsShop/>
}
else if(showtab===5)
{
  content=<Restaurant/>
}
else if(showtab===6)
{
  content=<GeneralRetail/>
}
  return (
      <div className="tab-content text-dark" id="pills-tabContent">
      <h1 className="text-center" style={{fontSize:30,fontWeight:'bold',}}>WoowLocal Pricing Plans</h1>
      <p className="text-center">Select your business category and unlock the perfect plan to skyrocket your growth by 5x!</p>
       <div className="category-tabs-container d-flex flex-wrap gap-3 mr-4">
        <button className={showtab===1?"nav-link active category-tab-button  btn-custom":"nav-link"} style={{margin:20 ,border:"1px solid black",padding:20,borderRadius:12}} onClick={()=>handletab(1)}>MobileDevicesAndElectronics</button>
         <button className={showtab===2?"nav-link active  category-tab-button ":"nav-link"} style={{margin:20 ,border:"1px solid black",padding:20,borderRadius:12}}  onClick={()=>handletab(2)}>HomeAppliances</button>
         <button className={showtab===3?"nav-link active category-tab-button  ":"nav-link"} style={{margin:20 ,border:"1px solid black",padding:20,borderRadius:12}} onClick={()=>handletab(3)}>Fashion & Apparel</button>
          <button className={showtab===4?"nav-link active category-tab-button  ":"nav-link"} style={{margin:20 ,border:"1px solid black",padding:20,borderRadius:12}} onClick={()=>handletab(4)}>Sports Shops</button>
           <button className={showtab===5?"nav-link active category-tab-button ":"nav-link"} style={{margin:20 ,border:"1px solid black",padding:20,borderRadius:12}} onClick={()=>handletab(5)}>Restaurants</button>
            <button className={showtab===6?"nav-link active category-tab-button ":"nav-link"}style={{margin:20 ,border:"1px solid black",padding:20,borderRadius:12}} onClick={()=>handletab(6)}>General Retail</button>
          
        </div>
        <center>
          <div className="container-fluid">
            {content}
          </div>
           
        </center>
    
    </div>
        
  )
}

export default Box