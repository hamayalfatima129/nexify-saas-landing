import React, { useState } from 'react';
import { comparisonData } from '../data';

function FeatureComparison() {
  const [expandedRow, setExpandedRow] = useState(null);

  return (
    <section className="py-20 px-4 bg-gray-50 dark:bg-gray-800">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
            Compare Features
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-300">
            See what each plan offers
          </p>
        </div>

        <div className="overflow-x-auto bg-white dark:bg-gray-900 rounded-2xl shadow-lg">
          <table className="w-full">
            <thead className="bg-gray-100 dark:bg-gray-800">
              <tr>
                {comparisonData.headers.map((header, index) => (
                  <th key={index} className="px-6 py-4 text-left text-sm font-semibold text-gray-900 dark:text-white">
                    {header}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {comparisonData.rows.map((row, index) => (
                <React.Fragment key={index}>
                  <tr
                    className="border-b border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-800 cursor-pointer transition"
                    onClick={() => setExpandedRow(expandedRow === index ? null : index)}
                  >
                    <td className="px-6 py-4 font-medium text-gray-900 dark:text-white">
                      {row.feature}
                    </td>
                    {row.values.map((value, i) => (
                      <td key={i} className="px-6 py-4 text-gray-600 dark:text-gray-300">
                        {value === '✅' ? '✅' : value === '❌' ? '❌' : value}
                      </td>
                    ))}
                  </tr>
                  {expandedRow === index && (
                    <tr className="bg-blue-50 dark:bg-blue-900/20">
                      <td colSpan="4" className="px-6 py-4 text-gray-600 dark:text-gray-300">
                        <span className="font-semibold">More details:</span> This feature includes advanced capabilities for enterprise needs.
                      </td>
                    </tr>
                  )}
                </React.Fragment>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}

export default FeatureComparison;
