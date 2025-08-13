export interface Service {
  slug: string;
  title: string;
  description: string;
  details: string;
  icon?: React.ComponentType<{ className?: string }>;
}

export interface ServiceArea {
    slug: string;
    name: string;
    description: string;
}

export interface Testimonial {
    quote: string;
    name: string;
    location: string;
}

// IMPORTANT: Go to https://web3forms.com/ and create a free access key.
// Replace the placeholder value below with your actual key.
export const WEB3FORMS_ACCESS_KEY = "YOUR_WEB3FORMS_ACCESS_KEY_HERE";

export const BUSINESS_INFO = {
    name: "Adara Home Healthcare",
    phone: "720-750-7383",
    phoneHref: "tel:720-750-7383",
    address: "11001 W 120th Ave, Suite 201, Broomfield, CO 80021",
    hours: "Monday - Friday: 9:00 AM - 5:00 PM",
    email: "contact@adarahealthcare.com"
};

export const SERVICES: Service[] = [
    {
        slug: 'skilled-nursing',
        title: 'Skilled Nursing',
        description: 'Professional nursing care provided by registered nurses in the comfort of your home.',
        details: 'Our skilled nursing services include complex wound care, medication management, post-surgical care, and chronic disease management. Our team of certified nurses works with your doctor to create a personalized care plan that ensures the best possible health outcomes.'
    },
    {
        slug: 'physical-therapy',
        title: 'Physical Therapy',
        description: 'Helping patients regain mobility and strength after an injury or surgery.',
        details: 'We offer personalized physical therapy programs to help you recover from injury, surgery, or illness. Our therapists focus on improving strength, balance, and mobility through targeted exercises and hands-on care, all within your home environment.'
    },
    {
        slug: 'wound-care',
        title: 'Wound Care',
        description: 'Specialized care for complex and non-healing wounds.',
        details: 'Adara provides expert wound care for surgical wounds, pressure ulcers, and other complex conditions. Our certified wound care specialists use the latest techniques and products to promote healing and prevent complications.'
    },
    {
        slug: 'speech-therapy',
        title: 'Speech Therapy',
        description: 'Assisting with speech, language, and swallowing disorders.',
        details: 'Our speech-language pathologists help patients of all ages overcome communication and swallowing challenges. We provide therapy for issues related to stroke, brain injury, and other neurological conditions to improve quality of life.'
    },
];

export const SERVICE_AREAS: ServiceArea[] = [
    {
        slug: 'broomfield',
        name: 'Broomfield',
        description: `As our home base, we offer our complete range of home healthcare services to all residents of Broomfield, CO. We are proud to be a part of this community and are dedicated to providing its residents with exceptional care.`
    },
    {
        slug: 'westminster',
        name: 'Westminster',
        description: `We are proud to extend our full suite of home healthcare services to the families of Westminster. Our team is frequently in the area and ready to assist with your skilled nursing, physical therapy, and other home health needs.`
    },
    {
        slug: 'thornton',
        name: 'Thornton',
        description: `Adara Home Healthcare serves the entire Thornton area, providing reliable and compassionate care. Whether you're in need of post-surgical care or long-term therapy, our professionals are here to help.`
    },
    {
        slug: 'arvada',
        name: 'Arvada',
        description: `Residents of Arvada can count on Adara for top-tier home healthcare services. We are committed to helping you or your loved one maintain independence and health at home.`
    }
];

export const TESTIMONIALS: Testimonial[] = [
    {
        quote: "Adara's physical therapy team was incredible. They helped my mother regain her strength and confidence after her fall. We are so grateful for their patience and expertise.",
        name: "John S.",
        location: "Broomfield, CO"
    },
    {
        quote: "The skilled nursing care we received for my father was exceptional. The nurses were not only professional but also incredibly compassionate. I highly recommend their services.",
        name: "Maria G.",
        location: "Westminster, CO"
    },
    {
        quote: "After my surgery, the wound care specialist from Adara was a lifesaver. They were knowledgeable and made sure I was comfortable and healing properly. Thank you!",
        name: "David L.",
        location: "Thornton, CO"
    },
    {
        quote: "We were overwhelmed with managing my husband's medications, but Adara's team stepped in and created a system that works perfectly. It's a huge weight off our shoulders.",
        name: "Susan P.",
        location: "Arvada, CO"
    },
     {
        quote: "The speech therapist was fantastic with my grandfather. She was so patient and encouraging, and we've seen a real improvement in his ability to communicate.",
        name: "Emily R.",
        location: "Broomfield, CO"
    }
];
