import React from 'react'

const pricingPlans2 = [
  {
    title: 'Basic(Onboard)',
    price: 'Free',
    features: [
      'Standard product listing',
      'Basic analytics',
      'Limited promotion',
    ],
  },
  {
    title: 'Starter',     
    price: '₹1,199',
    features: [
      'Enhanced visual showcase',
      'size recommendation system',
      'Advanced analytics',
    ],
  },
  {
    title: 'Enterprise',
    price: '₹2,999',
    features: [
      'Complete digital integration',
      'Virtual try-on technology',
      'Lowest commission rate',
      'Influencer partnership support',
    ],
  },
];
const PricingCard = ({ title, price, features }) => {
  return (
    <div className="col-md-4">
      <div className="card p-4 rounded-circle-top shadow-sm h-100">
        <h2 className="card-title fw-bold">{title}</h2>
        <div className="display-3 fw-bold">{price}</div>
        <ul className="list-unstyled text-start my-4">
          {features.map((feature, index) => (
            <li key={index}>
              <i className="bi bi-check-circle-fill text-success me-2"></i> {feature}
            </li>
          ))}
        </ul>
        <div className="mt-auto">
          <button className="btn  btn-lg w-100 rounded-pill" style={{backgroundColor:"#6A0DAD",color:"white"}}>Buy Now</button>
        </div>
      </div>
    </div>
  );
};
const FashionAndApparel = () => {
  return (
    <div id='fade'>
         <div className="row justify-content-center g-4">
        {pricingPlans2.map((plan, index) => (
          <PricingCard
            key={index}
            title={plan.title}
            price={plan.price}
            features={plan.features}
          />
        ))}
      </div>

      <div className="mt-5">
        <button className="btn btn-outline-secondary">For More Details</button>
      </div><br/><br/><br/><br/>
      <div className="">
        {/* <img src={screencapture} width={1000}></img> */}
       <section className="container" id='poster'>
       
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
    </div>
  )
}
export default FashionAndApparel;