import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { SERVICES, BUSINESS_INFO } from '../constants';
import NotFoundPage from './NotFoundPage';

const ServiceDetailPage: React.FC = () => {
    const { slug } = useParams<{ slug: string }>();
    const service = SERVICES.find((s) => s.slug === slug);

    if (!service) {
        return <NotFoundPage />;
    }

    return (
        <div className="bg-white py-16 sm:py-24">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
                    <div className="lg:col-span-2">
                        <h1 className="text-4xl font-extrabold text-gray-900 sm:text-5xl">
                            {service.title} in Broomfield
                        </h1>
                        <div className="mt-8 prose prose-lg text-gray-600 max-w-none">
                            <p>{service.details}</p>
                            <p>
                                All our services are provided by certified and experienced professionals who are dedicated to your well-being. We coordinate with your primary physician to ensure our {service.title.toLowerCase()} plan aligns perfectly with your overall health strategy.
                            </p>
                        </div>
                    </div>
                    <div className="lg:col-span-1">
                        <div className="bg-blue-50 p-8 rounded-lg shadow-md sticky top-28">
                            <h3 className="text-2xl font-bold text-gray-900">Request This Service</h3>
                            <p className="mt-4 text-gray-600">
                                Contact us today to learn more about our {service.title} services or to schedule a free consultation.
                            </p>
                            <div className="mt-6">
                                <Link
                                    to="/contact"
                                    className="w-full text-center block bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition duration-300"
                                >
                                    Contact Us
                                </Link>
                                <a
                                    href={BUSINESS_INFO.phoneHref}
                                    className="mt-4 w-full text-center block bg-gray-200 text-gray-800 px-6 py-3 rounded-lg font-semibold hover:bg-gray-300 transition duration-300"
                                >
                                    Call Us: {BUSINESS_INFO.phone}
                                </a>
                            </div>
                        </div>
                    </div>
                </div>

                 <div className="mt-20">
                    <h3 className="text-2xl font-bold text-center text-gray-900">Other Services We Offer</h3>
                     <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {SERVICES.filter(s => s.slug !== slug).map(otherService => (
                            <div key={otherService.slug} className="bg-gray-50 p-6 rounded-lg shadow-sm hover:shadow-md transition-shadow">
                                <h4 className="text-xl font-semibold">{otherService.title}</h4>
                                <p className="mt-2 text-gray-600">{otherService.description}</p>
                                <Link to={`/services/${otherService.slug}`} className="mt-4 inline-block text-blue-600 font-semibold hover:text-blue-800">
                                    Learn More &rarr;
                                </Link>
                            </div>
                        ))}
                     </div>
                 </div>
            </div>
        </div>
    );
};

export default ServiceDetailPage;
