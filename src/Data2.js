
import React, { useState } from 'react'
import { categories } from './Data';

const Data2 = () => {
     const [activeCategory, setActiveCategory] = useState();
    const pricingPlans2=[
    {
    id2: "basic",
    category2: "all", // "all" can be a default or apply to all initially
    title2: "Basic(Onboard)",
    price2: "Free",
    features2: [
      "Standard listing",
      "Basic product showcase",
      "Limited promotion options",
    ],
  },
  {
    id2: "starter",
    category2: "all",
    title2: "Starter",
    price2: "₹799",
    features2: [
      "Enhanced product display",
      "Installation service integration",
      "Performance analytics",
    ],
  },
  {
    id2: "enterprise",
    category2: "all",
    title2: "Enterprise",
    price2: "₹1,999",
    features2: [
      "Complete platform integration",
      "Financing option support",
      "Lowest commission rate",
      "Dedicated support manager",
    ],
    
  },
 ];
  return (
    <div>
         
    </div>
  )
}

export default Data2
