import React from 'react';
import { Link } from 'react-router-dom';
import { SERVICES } from '../constants';

const ServicesListPage: React.FC = () => {
  return (
    <div className="bg-white py-16 sm:py-24">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h1 className="text-4xl font-extrabold text-gray-900 sm:text-5xl">Our Home Healthcare Services</h1>
          <p className="mt-4 max-w-2xl mx-auto text-xl text-gray-600">
            We provide a comprehensive range of professional services to support your health and independence at home.
          </p>
        </div>

        <div className="mt-16 grid grid-cols-1 md:grid-cols-2 gap-8">
          {SERVICES.map((service) => (
            <div key={service.slug} className="bg-gray-50 rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300 p-8 flex flex-col">
              <h2 className="text-2xl font-bold text-gray-900">{service.title}</h2>
              <p className="mt-4 text-gray-600 flex-grow">{service.description}</p>
              <Link
                to={`/services/${service.slug}`}
                className="mt-6 inline-block self-start bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition duration-300"
              >
                Learn More
              </Link>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ServicesListPage;
