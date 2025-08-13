import React from 'react';
import { Link } from 'react-router-dom';
import { SERVICES, TESTIMONIALS, BUSINESS_INFO } from '../constants';
import { CheckCircleIcon } from '../components/Icons';

const HomePage: React.FC = () => {
    const featuredTestimonial = TESTIMONIALS[0];

    return (
        <div className="bg-white">
            {/* Hero Section */}
            <section className="bg-blue-50 relative">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-32 flex flex-col items-center text-center">
                    <h1 className="text-4xl md:text-6xl font-extrabold text-gray-900 leading-tight">
                        Broomfield's Premier <span className="text-blue-600">Home Healthcare</span> Provider
                    </h1>
                    <p className="mt-6 text-lg md:text-xl text-gray-600 max-w-3xl">
                        {BUSINESS_INFO.name} is dedicated to providing compassionate, professional, and personalized care in the comfort of your own home.
                    </p>
                    <div className="mt-8 flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4">
                        <Link to="/contact" className="px-8 py-4 bg-blue-600 text-white font-semibold rounded-lg shadow-md hover:bg-blue-700 transition-transform transform hover:scale-105">
                            Request a Free Consultation
                        </Link>
                        <Link to="/services" className="px-8 py-4 bg-white text-blue-600 font-semibold rounded-lg shadow-md hover:bg-gray-100 transition-transform transform hover:scale-105">
                            Explore Our Services
                        </Link>
                    </div>
                </div>
                <div className="absolute inset-0 bg-grid-slate-100 [mask-image:linear-gradient(0deg,#fff,rgba(255,255,255,0))]"></div>
            </section>

            {/* Services Preview Section */}
            <section className="py-16 sm:py-24">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center">
                        <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">Comprehensive In-Home Care</h2>
                        <p className="mt-4 text-lg text-gray-600">We offer a wide range of services to meet your unique health needs.</p>
                    </div>
                    <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                        {SERVICES.map((service) => (
                            <div key={service.slug} className="bg-gray-50 p-6 rounded-lg shadow-sm hover:shadow-lg transition-shadow duration-300">
                                <h3 className="text-xl font-semibold text-gray-900">{service.title}</h3>
                                <p className="mt-2 text-gray-600">{service.description}</p>
                                <Link to={`/services/${service.slug}`} className="mt-4 inline-block text-blue-600 font-semibold hover:text-blue-800">
                                    Learn More &rarr;
                                </Link>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
            
            {/* Why Choose Us Section */}
            <section className="bg-blue-50 py-16 sm:py-24">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                        <div>
                            <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">Why Adara Home Healthcare?</h2>
                            <p className="mt-4 text-lg text-gray-600">We are committed to excellence and providing the highest quality of care to our patients in Broomfield and beyond.</p>
                            <ul className="mt-8 space-y-4">
                                <li className="flex items-start">
                                    <CheckCircleIcon className="flex-shrink-0 h-6 w-6 text-blue-600 mr-3 mt-1" />
                                    <div>
                                        <h4 className="text-lg font-semibold">Patient-Centered Care</h4>
                                        <p className="text-gray-600">Your needs and goals are at the heart of every personalized care plan we create.</p>
                                    </div>
                                </li>
                                <li className="flex items-start">
                                    <CheckCircleIcon className="flex-shrink-0 h-6 w-6 text-blue-600 mr-3 mt-1" />
                                    <div>
                                        <h4 className="text-lg font-semibold">Experienced Professionals</h4>
                                        <p className="text-gray-600">Our team consists of highly trained and certified nurses, therapists, and caregivers.</p>
                                    </div>
                                </li>
                                <li className="flex items-start">
                                    <CheckCircleIcon className="flex-shrink-0 h-6 w-6 text-blue-600 mr-3 mt-1" />
                                    <div>
                                        <h4 className="text-lg font-semibold">Locally Owned & Operated</h4>
                                        <p className="text-gray-600">As a local business, we are deeply invested in the health and well-being of our community.</p>
                                    </div>
                                </li>
                            </ul>
                        </div>
                        <div className="rounded-lg overflow-hidden shadow-2xl">
                             <img src="https://picsum.photos/seed/caregiver/600/400" alt="Compassionate caregiver assisting a senior patient at home in Broomfield" className="w-full h-full object-cover"/>
                        </div>
                    </div>
                </div>
            </section>

            {/* Featured Testimonial Section */}
            <section className="py-16 sm:py-24">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
                     <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">What Our Clients Say</h2>
                     <div className="mt-8 max-w-3xl mx-auto">
                        <blockquote className="text-xl text-gray-700 italic">
                           "{featuredTestimonial.quote}"
                        </blockquote>
                        <cite className="mt-4 block font-semibold text-gray-900 not-italic">
                            {featuredTestimonial.name}, <span className="text-gray-600 font-normal">{featuredTestimonial.location}</span>
                        </cite>
                     </div>
                     <Link to="/testimonials" className="mt-8 inline-block text-blue-600 font-semibold hover:text-blue-800">
                        Read More Testimonials &rarr;
                    </Link>
                </div>
            </section>

        </div>
    );
};

export default HomePage;
