import React from 'react'
import "./App"
const pricingPlans = [
  {
    title: 'Basic(Onboard)',
    price: 'Free',
    features: [
      'Standard listing',
      'Basic analytics',
      'Limited promotion options',
    ],
  },
  {
    title: 'Starter',
    price: '₹999',
    features: [
      'Enhanced product showcase',
      'Advanced analytics',
      'Priority placement',
      'Marketing support',
    ],
  },
  {
    title: 'Enterprise',
    price: '₹2,499',
    features: [
      'Complete platform integration',
      'Full marketing support',
      'Lowest commission rate',
      'Dedicated account manager',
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
const MobileDevicesAndElectronics = () => {
  return (
    <div id='fade'>
         <div className="row justify-content-center g-4">
        {pricingPlans.map((plan, index) => (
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

export default MobileDevicesAndElectronics