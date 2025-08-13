import React from 'react';
import { Link } from 'react-router-dom';
import { SERVICE_AREAS } from '../constants';

const ServiceAreasListPage: React.FC = () => {
  return (
    <div className="bg-blue-50 py-16 sm:py-24">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h1 className="text-4xl font-extrabold text-gray-900 sm:text-5xl">Our Service Areas</h1>
          <p className="mt-4 max-w-2xl mx-auto text-xl text-gray-600">
            We proudly offer our full range of home healthcare services to the following communities in Colorado.
          </p>
        </div>

        <div className="mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {SERVICE_AREAS.map((area) => (
            <Link 
              key={area.slug} 
              to={`/service-areas/${area.slug}`}
              className="block bg-white rounded-lg shadow-md hover:shadow-xl hover:-translate-y-1 transition-all duration-300 p-8 text-center"
            >
              <h2 className="text-2xl font-bold text-blue-700">{area.name}</h2>
            </Link>
          ))}
        </div>
         <div className="mt-16 text-center text-gray-600">
            <p>Don't see your city? <Link to="/contact" className="text-blue-600 font-semibold hover:underline">Contact us</Link> to see if we can provide services in your area.</p>
        </div>
      </div>
    </div>
  );
};

export default ServiceAreasListPage;
