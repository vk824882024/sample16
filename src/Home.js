import "slick-carousel/slick/slick.css"; 
import "slick-carousel/slick/slick-theme.css";
import DeliveringMoments from './DeliveringMoments';
import Section3 from './Section3';
import Section4 from './Section4';  
import Section5 from './Section5';
import Section11 from "./section11";
import Features from "./Features";
import Banner from "./Banner";  
import CategoryTabs from './CategoryTabs';
import PricingCard from './PricingCard';
 
import RecipeForSuccess from "./RecipeForSuccess";
import "bootstrap/dist/css/bootstrap.min.css";
import Blogs from "./Blogs";
import { useEffect, useState } from "react";
import App from "./App";
import { Card2 } from "react";
import Box from "./Box";
import './App.css'
import Details from "./Details";
import { Spinner } from "react-bootstrap";
import SpinnerWheel from "./Spinner";
const Home = () => {

  return (
<div>
  <Features/>
   <DeliveringMoments/>
    <Section3/>
    <Banner/>
    <Section4/>
    <Section5/>
    <Section11/>
    <Box/><br/><br/>
    <Details/>
    <RecipeForSuccess/>
    <Blogs/>  
    {/* <Section/>
    <CallToAction/> */}
   
</div>
  )
}

export default Home
