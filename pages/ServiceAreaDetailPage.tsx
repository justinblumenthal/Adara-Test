import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { SERVICE_AREAS, SERVICES, BUSINESS_INFO } from '../constants';
import NotFoundPage from './NotFoundPage';

const ServiceAreaDetailPage: React.FC = () => {
    const { slug } = useParams<{ slug: string }>();
    const area = SERVICE_AREAS.find((a) => a.slug === slug);

    if (!area) {
        return <NotFoundPage />;
    }

    return (
        <div className="bg-white py-16 sm:py-24">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center">
                    <h1 className="text-4xl font-extrabold text-gray-900 sm:text-5xl">
                        Home Healthcare Services in <span className="text-blue-600">{area.name}, CO</span>
                    </h1>
                    <p className="mt-4 max-w-3xl mx-auto text-xl text-gray-600">
                        {area.description}
                    </p>
                </div>

                <div className="mt-16">
                    <h2 className="text-3xl font-bold text-center text-gray-900">Services Available in {area.name}</h2>
                    <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-8">
                        {SERVICES.map(service => (
                            <div key={service.slug} className="bg-gray-50 p-6 rounded-lg shadow-sm">
                                <h3 className="text-xl font-semibold text-gray-900">{service.title}</h3>
                                <p className="mt-2 text-gray-600">{service.description}</p>
                                <Link to={`/services/${service.slug}`} className="mt-4 inline-block text-blue-600 font-semibold hover:text-blue-800">
                                    Learn More &rarr;
                                </Link>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="mt-16 bg-blue-50 rounded-lg p-8 text-center">
                     <h3 className="text-2xl font-bold text-gray-900">Ready to Get Started in {area.name}?</h3>
                     <p className="mt-4 text-gray-600">Our team is ready to assist you. Contact us for a free, no-obligation consultation.</p>
                      <div className="mt-6">
                        <Link
                            to="/contact"
                            className="inline-block bg-blue-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-700 transition duration-300"
                        >
                            Schedule Consultation
                        </Link>
                    </div>
                </div>

            </div>
        </div>
    );
};

export default ServiceAreaDetailPage;
