import React from 'react';
import PropertyCard from '../components/PropertyCard';

const Sales = () => {
    const saleProperties = [
        // Sample sale properties data
        {
            title: "Modern Penthouse - Oran",
            price: "45M DZD",
            location: "City Center • 3 Bed • 2.5 Bath",
            image: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
            type: "For Sale"
        },
        // Add more properties as needed
    ];

    return (
        <div className="py-20 bg-stone-50">
            <div className="max-w-7xl mx-auto px-6 lg:px-8">
                <h1 className="font-playfair text-4xl md:text-5xl font-bold text-stone-800 mb-4">Properties for Sale</h1>
                <p className="text-xl text-stone-600 mb-8">Exclusive real estate opportunities across Algeria</p>
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {saleProperties.map((property, index) => (
                        <PropertyCard key={index} property={property} onClick={() => console.log('Show details for', property.title)} />
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Sales;
