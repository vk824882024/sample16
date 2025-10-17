import React from 'react'

const Details = () => {
  return (
    <div>
         <div className="mt-5">
          <center>
<button className="btn btn-outline-secondary">For More Details</button>
          </center>
        
      </div><br/><br/><br/><br/>
   <section className="container-fluid" id='poster'>
       
        <div className="text-light">
        <div className="row align-items-center">
          {/* Left Column: Heading */}
          <div className="col-lg-4 col-md-12 text-center text-lg-start mb-4 mb-lg-0">
            <h1 className="display-4 fw-bold font-weight-bolder" style={{fontSize:20}}>
              Growth Your Business with WoowLocal!
            </h1>
            <p>
             Showcase your products to local customers, receive online resewrvations, and have drive more in-store sales. Join now and expand your reach! 
            </p>
          </div>

          {/* Right Column: Text Content */}
           {/* <img src={mobilephone}  style={{marginTop:-20,marginLeft:500  }}></img> */}
           
          </div>
        </div>
      
        
       </section>
    </div>
  )
}

export default Details