import React, { useState } from 'react';
import { BUSINESS_INFO, WEB3FORMS_ACCESS_KEY } from '../constants';
import { PhoneIcon, MailIcon, MapPinIcon, ClockIcon } from '../components/Icons';

const ContactPage: React.FC = () => {
    const [formState, setFormState] = useState({ name: '', email: '', phone: '', message: '' });
    const [submissionStatus, setSubmissionStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
    const [submissionMessage, setSubmissionMessage] = useState('');

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        setFormState({ ...formState, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        
        if (WEB3FORMS_ACCESS_KEY === "YOUR_WEB3FORMS_ACCESS_KEY_HERE") {
            setSubmissionStatus('error');
            setSubmissionMessage('Form not configured. Please add a Web3Forms Access Key in constants.ts.');
            return;
        }

        setSubmissionStatus('submitting');
        setSubmissionMessage('');

        const formData = new FormData(e.currentTarget);
        formData.append("access_key", WEB3FORMS_ACCESS_KEY);
        formData.append("subject", `New Contact from ${formState.name} - Adara Website`);
        formData.append("from_name", "Adara Healthcare Website");
        
        // This is a honeypot field for spam bots
        if (formData.get("botcheck")) {
            // Bot detected
            return;
        }
        formData.delete('botcheck');


        try {
            const response = await fetch("https://api.web3forms.com/submit", {
                method: "POST",
                body: formData,
            });

            const data = await response.json();

            if (data.success) {
                setSubmissionStatus('success');
                setSubmissionMessage('Thank you! Your message has been sent. We will contact you shortly.');
                (e.target as HTMLFormElement).reset();
                 setFormState({ name: '', email: '', phone: '', message: '' });
            } else {
                console.error("Error from Web3Forms:", data);
                setSubmissionStatus('error');
                setSubmissionMessage(data.message || 'Oops! Something went wrong. Please try again.');
            }
        } catch (error) {
            console.error("Submission Error:", error);
            setSubmissionStatus('error');
            setSubmissionMessage('Oops! There was a problem submitting your form. Please check your connection and try again.');
        }
    };

    return (
        <div className="bg-white py-16 sm:py-24">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center">
                    <h1 className="text-4xl font-extrabold text-gray-900 sm:text-5xl">Contact Us</h1>
                    <p className="mt-4 max-w-2xl mx-auto text-xl text-gray-600">
                        We're here to help. Reach out to us with any questions or to schedule a free consultation.
                    </p>
                </div>

                <div className="mt-16 grid grid-cols-1 lg:grid-cols-2 gap-12">
                    {/* Contact Form */}
                    <div className="bg-gray-50 p-8 rounded-lg shadow-md">
                        <h2 className="text-2xl font-bold text-gray-900 mb-6">Send Us a Message</h2>
                        <form onSubmit={handleSubmit} className="space-y-6">
                            <input type="hidden" name="access_key" value={WEB3FORMS_ACCESS_KEY} />
                            {/* Honeypot field for spam protection */}
                            <input type="checkbox" name="botcheck" className="hidden" style={{display: 'none'}} />

                            <div>
                                <label htmlFor="name" className="block text-sm font-medium text-gray-700">Full Name</label>
                                <input type="text" name="name" id="name" required className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500" value={formState.name} onChange={handleChange} />
                            </div>
                            <div>
                                <label htmlFor="email" className="block text-sm font-medium text-gray-700">Email Address</label>
                                <input type="email" name="email" id="email" required className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500" value={formState.email} onChange={handleChange} />
                            </div>
                            <div>
                                <label htmlFor="phone" className="block text-sm font-medium text-gray-700">Phone Number (Optional)</label>
                                <input type="tel" name="phone" id="phone" className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500" value={formState.phone} onChange={handleChange} />
                            </div>
                            <div>
                                <label htmlFor="message" className="block text-sm font-medium text-gray-700">Message</label>
                                <textarea name="message" id="message" rows={4} required className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500" value={formState.message} onChange={handleChange}></textarea>
                            </div>
                            <div>
                                <button 
                                    type="submit" 
                                    className="w-full bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition duration-300 disabled:bg-gray-400 disabled:cursor-not-allowed"
                                    disabled={submissionStatus === 'submitting'}
                                >
                                    {submissionStatus === 'submitting' ? 'Submitting...' : 'Submit'}
                                </button>
                            </div>
                            {submissionMessage && (
                                <div className={`mt-4 text-center text-sm font-medium p-3 rounded-md ${submissionStatus === 'success' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                                    {submissionMessage}
                                </div>
                            )}
                        </form>
                    </div>
                    
                    {/* Contact Info & Map */}
                    <div>
                        <div className="space-y-6 text-lg">
                            <h3 className="text-2xl font-bold text-gray-900">Our Information</h3>
                             <p className="flex items-start">
                                <MapPinIcon className="w-6 h-6 mr-4 mt-1 text-blue-600 flex-shrink-0" />
                                <span>{BUSINESS_INFO.address}</span>
                            </p>
                             <p className="flex items-center">
                                <PhoneIcon className="w-6 h-6 mr-4 text-blue-600 flex-shrink-0" />
                                <a href={BUSINESS_INFO.phoneHref} className="hover:text-blue-700">{BUSINESS_INFO.phone}</a>
                            </p>
                             <p className="flex items-center">
                                <MailIcon className="w-6 h-6 mr-4 text-blue-600 flex-shrink-0" />
                                <a href={`mailto:${BUSINESS_INFO.email}`} className="hover:text-blue-700">{BUSINESS_INFO.email}</a>
                            </p>
                             <p className="flex items-center">
                                <ClockIcon className="w-6 h-6 mr-4 text-blue-600 flex-shrink-0" />
                                <span>{BUSINESS_INFO.hours}</span>
                            </p>
                             <p className="mt-4 text-gray-600 text-base">We also display credit card logos on our payment portal. We accept Visa, Mastercard, and American Express.</p>
                        </div>
                        <div className="mt-8 rounded-lg overflow-hidden shadow-md">
                             <iframe
                                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3062.261842861213!2d-105.1245846846206!3d39.91404197942663!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x876b8a6a35ce30d5%3A0x6a05e24744795779!2s11001%20W%20120th%20Ave%2C%20Broomfield%2C%20CO%2080021!5e0!3m2!1sen!2sus!4v1678886412345"
                                width="100%"
                                height="400"
                                style={{ border: 0 }}
                                allowFullScreen={true}
                                loading="lazy"
                                referrerPolicy="no-referrer-when-downgrade"
                                title="Google Map of Adara Home Healthcare Location">
                            </iframe>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ContactPage;
