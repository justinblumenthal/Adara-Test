import React from 'react';

const AboutPage: React.FC = () => {
    return (
        <div className="bg-white py-16 sm:py-24">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
                    <div>
                        <h1 className="text-4xl font-extrabold text-gray-900 sm:text-5xl">About Adara Home Healthcare</h1>
                        <p className="mt-4 text-xl text-gray-600">
                            Our mission is to provide better home healthcare. We are committed to delivering the highest quality of patient care with compassion and respect for each person.
                        </p>
                        <div className="mt-8 prose prose-lg text-gray-600">
                            <p>
                                Founded in Broomfield, CO, Adara Home Healthcare was built on the principle that the best care is provided in the comfort and familiarity of one's own home. We believe in a patient-first approach, where every care plan is as unique as the individual we serve.
                            </p>
                            <p>
                                Our team of skilled nurses, therapists, and caregivers are not just experts in their fields; they are passionate individuals dedicated to making a positive impact in the lives of our patients and their families. We work collaboratively with your physicians to ensure a seamless and holistic care experience.
                            </p>
                            <p>
                                At Adara, we are more than just a healthcare provider—we are your neighbors, and we are honored to serve our community.
                            </p>
                        </div>
                    </div>
                     <div className="rounded-lg overflow-hidden shadow-xl">
                        <img src="https://picsum.photos/seed/team/600/700" alt="The dedicated team of Adara Home Healthcare professionals" className="w-full h-full object-cover" />
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AboutPage;
