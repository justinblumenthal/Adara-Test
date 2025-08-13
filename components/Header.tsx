import React, { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { BUSINESS_INFO } from '../constants';
import { PhoneIcon, MenuIcon, XIcon, ChevronDownIcon } from './Icons';

const Header: React.FC = () => {
  const [isMobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isServicesOpen, setServicesOpen] = useState(false);
  const [isAreasOpen, setAreasOpen] = useState(false);

  const activeLinkStyle = {
    color: '#2563EB', // blue-600
    fontWeight: '600',
  };

  const navLinkClass = "py-2 text-gray-600 hover:text-blue-600 transition duration-300";

  const renderNavLinks = (isMobile = false) => (
    <>
      <NavLink to="/" className={navLinkClass} style={({ isActive }) => (isActive ? activeLinkStyle : {})} onClick={() => setMobileMenuOpen(false)}>Home</NavLink>
      <NavLink to="/about" className={navLinkClass} style={({ isActive }) => (isActive ? activeLinkStyle : {})} onClick={() => setMobileMenuOpen(false)}>About Us</NavLink>
      <div className="relative">
        <button onClick={() => setServicesOpen(!isServicesOpen)} className={`${navLinkClass} flex items-center`}>
          Services <ChevronDownIcon className={`w-4 h-4 ml-1 transition-transform ${isServicesOpen ? 'rotate-180' : ''}`} />
        </button>
        {isServicesOpen && (
          <div className={`${isMobile ? 'pl-4' : 'absolute z-10 mt-2 w-48 bg-white rounded-md shadow-lg'}`}>
            <NavLink to="/services" className={`${navLinkClass} block px-4`} style={({ isActive }) => (isActive ? activeLinkStyle : {})} onClick={() => { setMobileMenuOpen(false); setServicesOpen(false); }}>All Services</NavLink>
            <NavLink to="/services/skilled-nursing" className={`${navLinkClass} block px-4`} onClick={() => { setMobileMenuOpen(false); setServicesOpen(false); }}>Skilled Nursing</NavLink>
            <NavLink to="/services/physical-therapy" className={`${navLinkClass} block px-4`} onClick={() => { setMobileMenuOpen(false); setServicesOpen(false); }}>Physical Therapy</NavLink>
          </div>
        )}
      </div>
      <div className="relative">
        <button onClick={() => setAreasOpen(!isAreasOpen)} className={`${navLinkClass} flex items-center`}>
          Service Areas <ChevronDownIcon className={`w-4 h-4 ml-1 transition-transform ${isAreasOpen ? 'rotate-180' : ''}`} />
        </button>
        {isAreasOpen && (
          <div className={`${isMobile ? 'pl-4' : 'absolute z-10 mt-2 w-48 bg-white rounded-md shadow-lg'}`}>
            <NavLink to="/service-areas" className={`${navLinkClass} block px-4`} style={({ isActive }) => (isActive ? activeLinkStyle : {})} onClick={() => { setMobileMenuOpen(false); setAreasOpen(false); }}>All Areas</NavLink>
            <NavLink to="/service-areas/broomfield" className={`${navLinkClass} block px-4`} onClick={() => { setMobileMenuOpen(false); setAreasOpen(false); }}>Broomfield</NavLink>
            <NavLink to="/service-areas/westminster" className={`${navLinkClass} block px-4`} onClick={() => { setMobileMenuOpen(false); setAreasOpen(false); }}>Westminster</NavLink>
          </div>
        )}
      </div>
      <NavLink to="/testimonials" className={navLinkClass} style={({ isActive }) => (isActive ? activeLinkStyle : {})} onClick={() => setMobileMenuOpen(false)}>Testimonials</NavLink>
      <NavLink to="/contact" className={navLinkClass} style={({ isActive }) => (isActive ? activeLinkStyle : {})} onClick={() => setMobileMenuOpen(false)}>Contact Us</NavLink>
    </>
  );

  return (
    <header className="sticky top-0 bg-white/80 backdrop-blur-md shadow-md z-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-4">
          <Link to="/" className="text-2xl font-bold text-blue-700 hover:text-blue-800 transition">
            Adara Healthcare
          </Link>
          <nav className="hidden lg:flex items-center space-x-8 text-lg font-medium">
            {renderNavLinks()}
          </nav>
          <div className="flex items-center">
            <a href={BUSINESS_INFO.phoneHref} className="hidden sm:flex items-center bg-blue-600 text-white px-4 py-2 rounded-lg font-semibold hover:bg-blue-700 transition duration-300 shadow-sm">
              <PhoneIcon className="w-5 h-5 mr-2" />
              {BUSINESS_INFO.phone}
            </a>
            <button onClick={() => setMobileMenuOpen(!isMobileMenuOpen)} className="lg:hidden ml-4 text-gray-700 hover:text-blue-600">
              {isMobileMenuOpen ? <XIcon className="w-8 h-8" /> : <MenuIcon className="w-8 h-8" />}
            </button>
          </div>
        </div>
      </div>
      {isMobileMenuOpen && (
        <div className="lg:hidden bg-white border-t border-gray-200">
          <nav className="flex flex-col px-4 pt-2 pb-4 space-y-2 text-lg">
            {renderNavLinks(true)}
             <a href={BUSINESS_INFO.phoneHref} className="sm:hidden flex items-center justify-center bg-blue-600 text-white px-4 py-3 mt-4 rounded-lg font-semibold hover:bg-blue-700 transition duration-300 shadow-sm">
              <PhoneIcon className="w-5 h-5 mr-2" />
              Call Us: {BUSINESS_INFO.phone}
            </a>
          </nav>
        </div>
      )}
    </header>
  );
};

export default Header;
