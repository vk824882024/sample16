import React from 'react'
import "./App"

const pricingPlans5=[
   {
    title: 'Basic (Onboard)',
    price: 'Free',
    features: ['Standard menu listing', 'Basic order management', 'Limited analytics'],
  },
  {
    title: 'Starter',
    price: '₹1,299',
    features: ['Enhanced menu digitization', 'Delivery logistics support', 'Performance analytics'],
  },
  {
    title: 'Enterprise',
    price: '₹2,999',
    features: ['Complete platform integration', 'Fitness Challenge support', 'Lowest commission rate', 'Community engagement tools'],
  },
];const PricingCard = ({ title, price, features }) => {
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
const Restaurant = () => {
  return (
    <div id='fade'>
         <div className="row justify-content-center g-4">
        {pricingPlans5.map((plan, index) => (
          <PricingCard
            key={index}
            title={plan.title}
            price={plan.price}
            features={plan.features}
          />
        ))}
      </div>

      
    </div>
  )
}

export default Restaurant