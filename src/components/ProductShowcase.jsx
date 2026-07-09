import React, { useState } from 'react';
import { featuresData } from '../data';

function ProductShowcase() {
  const [hoveredId, setHoveredId] = useState(null);

  return (
    <section id="features" className="py-20 px-4 bg-white dark:bg-gray-900">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
            Powerful Features for Your Business
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            Everything you need to build, scale, and grow your SaaS product
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {featuresData.map((feature) => (
            <div
              key={feature.id}
              className="bg-gray-50 dark:bg-gray-800 rounded-2xl p-8 transition-all duration-300 hover:shadow-xl hover:-translate-y-2"
              onMouseEnter={() => setHoveredId(feature.id)}
              onMouseLeave={() => setHoveredId(null)}
            >
              <div className="text-5xl mb-4">{feature.icon}</div>
              <h3 className="text-2xl font-semibold text-gray-900 dark:text-white mb-3">
                {feature.title}
              </h3>
              <p className="text-gray-600 dark:text-gray-400">
                {feature.description}
              </p>
              {hoveredId === feature.id && (
                <div className="mt-4 text-blue-600 dark:text-blue-400 font-semibold animate-fadeIn">
                  Learn more →
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default ProductShowcase;
