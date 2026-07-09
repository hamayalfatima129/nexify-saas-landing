import React, { useState } from 'react';
import { pricingData } from '../data';

function Pricing() {
  const [isYearly, setIsYearly] = useState(false);
  
  // Choose monthly or yearly data
  const plans = isYearly ? pricingData.yearly : pricingData.monthly;

  return (
    <section id="pricing" className="py-20 px-4 bg-gray-50 dark:bg-gray-800">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
            Simple, Transparent Pricing
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-300">
            Choose the plan that fits your needs
          </p>
          
          {/* Toggle Button */}
          <div className="mt-6 inline-flex rounded-full bg-gray-200 dark:bg-gray-700 p-1">
            <button
              onClick={() => setIsYearly(false)}
              className={`px-6 py-2 rounded-full transition ${
                !isYearly ? 'bg-white dark:bg-gray-900 shadow' : ''
              }`}
            >
              Monthly
            </button>
            <button
              onClick={() => setIsYearly(true)}
              className={`px-6 py-2 rounded-full transition ${
                isYearly ? 'bg-white dark:bg-gray-900 shadow' : ''
              }`}
            >
              Yearly <span className="text-green-500 text-sm">Save 20%</span>
            </button>
          </div>
        </div>

        {/* Pricing Cards Grid */}
        <div className="grid md:grid-cols-3 gap-8">
          {plans.map((plan) => (
            <PricingCard key={plan.id} plan={plan} />
          ))}
        </div>
      </div>
    </section>
  );
}

// Child component - Pricing Card
function PricingCard({ plan }) {
  return (
    <div className={`bg-white dark:bg-gray-900 rounded-2xl p-8 shadow-lg hover:shadow-xl transition ${
      plan.popular ? 'border-2 border-blue-500 relative' : ''
    }`}>
      {plan.popular && (
        <span className="absolute -top-3 right-8 bg-blue-500 text-white px-4 py-1 rounded-full text-sm">
          Popular
        </span>
      )}
      
      <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
        {plan.name}
      </h3>
      <p className="text-gray-600 dark:text-gray-400 mb-4">{plan.description}</p>
      
      <div className="mb-6">
        <span className="text-5xl font-bold text-gray-900 dark:text-white">
          ${plan.price}
        </span>
        <span className="text-gray-600 dark:text-gray-400">/{plan.name === 'Enterprise' ? 'custom' : 'mo'}</span>
      </div>
      
      <ul className="space-y-3 mb-8">
        {plan.features.map((feature, index) => (
          <li key={index} className="flex items-center text-gray-700 dark:text-gray-300">
            <span className="text-green-500 mr-2">✓</span>
            {feature}
          </li>
        ))}
      </ul>
      
      <button className={`w-full py-3 rounded-lg font-semibold transition ${
        plan.popular
          ? 'bg-blue-600 hover:bg-blue-700 text-white'
          : 'bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600 text-gray-900 dark:text-white'
      }`}>
        {plan.cta}
      </button>
    </div>
  );
}

export default Pricing;