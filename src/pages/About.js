import React from 'react';

const About = () => {
    return (
        <div className="py-20 bg-stone-50">
            <div className="max-w-7xl mx-auto px-6 lg:px-8">
                <h1 className="font-playfair text-4xl md:text-5xl font-bold text-stone-800 mb-4">About Beitik</h1>
                <p className="text-xl text-stone-600 mb-8">Your trusted partner in luxury real estate across Algeria, connecting discerning clients with exceptional properties.</p>
                <h2 className="font-playfair text-3xl font-bold text-stone-800 mb-6">Our Story</h2>
                <p className="text-stone-600 leading-relaxed mb-6 text-lg">Founded with a vision to revolutionize the luxury real estate market in Algeria, Beitik has become the premier destination for exceptional properties. We specialize in connecting discerning clients with the finest homes, investment opportunities, and exclusive short-stay experiences.</p>
                <h2 className="font-playfair text-3xl font-bold text-stone-800 mb-6">Our Values</h2>
                <ul className="list-disc pl-5 text-stone-600">
                    <li>Excellence: Uncompromising quality in everything we do.</li>
                    <li>Trust: Building lasting relationships through transparency.</li>
                    <li>Innovation: Embracing technology to enhance experiences.</li>
                    <li>Service: Personalized attention for every client.</li>
                </ul>
            </div>
        </div>
    );
};

export default About;
