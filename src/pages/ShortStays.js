import React from 'react';
import PropertyCard from '../components/PropertyCard';

const ShortStays = () => {
    const shortStayProperties = [
        // Sample short stay properties data
        {
            title: "Luxury Villa - Algiers",
            price: "15,000 DZD/night",
            location: "Hydra District • 4 Bed • 3 Bath",
            image: "https://images.unsplash.com/photo-1571896349842-33c89424de2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
            type: "Short Stay"
        },
        // Add more properties as needed
    ];

    return (
        <div className="py-20 bg-stone-50">
            <div className="max-w-7xl mx-auto px-6 lg:px-8">
                <h1 className="font-playfair text-4xl md:text-5xl font-bold text-stone-800 mb-4">Luxury Short Stays</h1>
                <p className="text-xl text-stone-600 mb-8">Premium accommodations for your perfect getaway in Algeria</p>
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {shortStayProperties.map((property, index) => (
                        <PropertyCard key={index} property={property} onClick={() => console.log('Show details for', property.title)} />
                    ))}
                </div>
            </div>
        </div>
    );
};

export default ShortStays;
