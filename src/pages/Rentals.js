import React from 'react';
import PropertyCard from '../components/PropertyCard';

const Rentals = () => {
    const rentalProperties = [
        // Sample rental properties data
        {
            title: "Executive Apartment - Constantine",
            price: "120,000 DZD/month",
            location: "Business District • 2 Bed • 2 Bath",
            image: "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
            type: "For Rent"
        },
        // Add more properties as needed
    ];

    return (
        <div className="py-20 bg-stone-50">
            <div className="max-w-7xl mx-auto px-6 lg:px-8">
                <h1 className="font-playfair text-4xl md:text-5xl font-bold text-stone-800 mb-4">Properties for Rent</h1>
                <p className="text-xl text-stone-600 mb-8">Long-term luxury rentals in Algeria's finest locations</p>
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {rentalProperties.map((property, index) => (
                        <PropertyCard key={index} property={property} onClick={() => console.log('Show details for', property.title)} />
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Rentals;
