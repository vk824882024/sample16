import React from 'react'
import image3 from './Hamburger Button.jpg';
import image4 from './woowlocal.png';
import video from './banner_video.mp4';
import './App.css'
const Nav = () => {
  return (
    <div className="container-fluid header h-100 center" style={{backgroundAttachment:"fixed"}}>
      
  <nav className="navbar navbar-expand-lg  w-100 text-light bg-transparent" >
  <div className="container-fluid">
     <img src={image4} width={100} ></img>
   
   
    <button className="navbar-toggler" type="button" data-toggle="collapse" data-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
      <img src={image3} className="navbar-toggler-icon"/>
    </button>
    <div className="collapse navbar-collapse" style={{width:10,height:100}} id="navbarSupportedContent">
      
      <ul className="navbar-nav  m-lg-auto mb-2 ml-4 mb-lg-0" style={{paddingTop:10}}>
        {/* <li className='nav-item'>
            <a className="navbar- fw-bold" href="/" style={{color:"#6A0DAD",fontFamily:"cursive",fontSize:20}}>Corporate</a>
        </li> */}
        <li className="nav-item">
          <a href="/" style={{color:"#6A0DAD",fontFamily:"cursive",fontSize:20}} className=" navbar-link fw-bold nav-link active text-dark">Corporate</a>
        </li>
         <li className="nav-item">
          <a className="nav-link  fw-bold mb-1" href="/About" style={{color:"#6A0DAD",fontFamily:"cursive",fontSize:20}}>About</a>
        </li>
        <li className="nav-item"> 
          <a className="nav-link fw-bold" href="/ourmenu" style={{color:"#6A0DAD",fontFamily:"cursive",fontSize:20}}>our menu</a>
        </li>
        <li class="nav-item">
          <a class="nav-link  fw-bold" href="/Sustainability" style={{color:"#6A0DAD",fontFamily:"cursive",fontSize:20}}>Sustainability</a>-
        </li>
        <li class="nav-item">
          <a class="nav-link  fw-bold" href="/Newsroom" style={{color:"#6A0DAD",fontFamily:"cursive",fontSize:20}}>Blogs</a>
        </li>
        <li class="nav-item">
          <a class="nav-link  fw-bold" href="" style={{color:"#6A0DAD",fontFamily:"cursive",fontSize:20}}>Careers</a>
        </li>
        <li className="nav-item">
          <a class="nav-link  fw-bold" href="" style={{color:"#6A0DAD",fontFamily:"cursive",fontSize:20}}>Investors</a>
        </li>
        <li className='nav-item'>
          <a href='/Contact'  className='nav-link text-light bg-dark rounded' type="button">Contact us</a>
        </li>
      </ul>
      
    </div>
   
  </div>
</nav>
 <div className=" embed-responsive embed-responsive-16by9">
  {/* <iframe className=" embed-responsive-item" src={video} width={200} height={400}/> */}
   <video controls  className="embed-responsive-item" autoPlay="on">
  <source src={video} type="video/mp4" className="container-fluid">
  </source>
 
 
  </video> 
   {/* <div className="text-center justify-content-end" style={{marginLeft:30,paddingTop:3}}>
      <h1 className="fw-bold text-light ml-5 mt-5" style={{marginRight:40}}>Welcome to Woowlocal </h1>
      <p className="text-light">Your one-stop shop for fresh groceries & daily needs</p>
      
    </div> */}
    <center>
 <div className="container-fluid row-cols-md-4 row-cols-lg-6 row-cols-sm-2">
 {/* <img src={image5} width={200} style={{marginTop:-400,backgroundAttachment:"fixed"}} className=" container-sm"/>
 <img src={image6} width={200} style={{marginTop:-400}} className=""/>
  <img src={image7} width={200} style={{marginTop:-400}} className="container-sm"/>  */}
 
</div>
</center>
</div>



    </div>
  )
}

export default Nav