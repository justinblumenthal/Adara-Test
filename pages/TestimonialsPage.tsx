import React from 'react';
import { TESTIMONIALS } from '../constants';

const TestimonialsPage: React.FC = () => {
    return (
        <div className="bg-blue-50 py-16 sm:py-24">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center">
                    <h1 className="text-4xl font-extrabold text-gray-900 sm:text-5xl">Client Testimonials</h1>
                    <p className="mt-4 max-w-2xl mx-auto text-xl text-gray-600">
                        Hear what our patients and their families have to say about our care.
                    </p>
                </div>

                <div className="mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {TESTIMONIALS.map((testimonial, index) => (
                        <div key={index} className="bg-white p-8 rounded-lg shadow-md flex flex-col">
                            <blockquote className="text-gray-600 italic flex-grow">
                                "{testimonial.quote}"
                            </blockquote>
                            <cite className="mt-6 block font-bold text-gray-900 not-italic">
                                {testimonial.name}
                                <span className="block text-sm font-medium text-blue-600">{testimonial.location}</span>
                            </cite>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default TestimonialsPage;
