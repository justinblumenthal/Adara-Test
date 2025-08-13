import React from 'react';
import { Link } from 'react-router-dom';
import { BUSINESS_INFO, SERVICES, SERVICE_AREAS } from '../constants';
import { PhoneIcon, MailIcon, MapPinIcon, ClockIcon } from './Icons';

const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-800 text-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          
          {/* About Section */}
          <div className="col-span-1 md:col-span-2 lg:col-span-1">
            <h3 className="text-xl font-bold mb-4 text-blue-400">Adara Home Healthcare</h3>
            <p className="text-gray-300 text-sm">
              Providing compassionate and professional home healthcare services to Broomfield and surrounding communities. Your health and comfort are our mission.
            </p>
          </div>

          {/* Quick Links Section */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li><Link to="/about" className="text-gray-300 hover:text-white transition">About Us</Link></li>
              <li><Link to="/services" className="text-gray-300 hover:text-white transition">Our Services</Link></li>
              <li><Link to="/service-areas" className="text-gray-300 hover:text-white transition">Service Areas</Link></li>
              <li><Link to="/testimonials" className="text-gray-300 hover:text-white transition">Testimonials</Link></li>
              <li><Link to="/contact" className="text-gray-300 hover:text-white transition">Contact Us</Link></li>
            </ul>
          </div>
          
          {/* Services Section */}
           <div>
            <h3 className="text-lg font-semibold mb-4">Our Services</h3>
            <ul className="space-y-2">
              {SERVICES.slice(0, 4).map(service => (
                <li key={service.slug}>
                  <Link to={`/services/${service.slug}`} className="text-gray-300 hover:text-white transition">{service.title}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info Section */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Contact Information</h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start">
                <MapPinIcon className="w-5 h-5 mr-3 mt-1 text-blue-400 flex-shrink-0" />
                <span className="text-gray-300">{BUSINESS_INFO.address}</span>
              </li>
              <li className="flex items-center">
                <PhoneIcon className="w-5 h-5 mr-3 text-blue-400 flex-shrink-0" />
                <a href={BUSINESS_INFO.phoneHref} className="text-gray-300 hover:text-white transition">{BUSINESS_INFO.phone}</a>
              </li>
              <li className="flex items-center">
                <MailIcon className="w-5 h-5 mr-3 text-blue-400 flex-shrink-0" />
                <a href={`mailto:${BUSINESS_INFO.email}`} className="text-gray-300 hover:text-white transition">{BUSINESS_INFO.email}</a>
              </li>
              <li className="flex items-center">
                <ClockIcon className="w-5 h-5 mr-3 text-blue-400 flex-shrink-0" />
                <span className="text-gray-300">{BUSINESS_INFO.hours}</span>
              </li>
            </ul>
          </div>

        </div>
      </div>
      <div className="bg-gray-900 py-4">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center text-gray-400 text-sm">
          &copy; {new Date().getFullYear()} {BUSINESS_INFO.name}. All Rights Reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
