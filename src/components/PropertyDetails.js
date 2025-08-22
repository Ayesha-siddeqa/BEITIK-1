import React from 'react';

const PropertyDetails = ({ property }) => {
    return (
        <div>
            <div className="h-80 overflow-hidden relative">
                <img src={property.image} alt={property.title} className="w-full h-full object-cover" />
                <div className="absolute top-4 left-4 bg-green-600 text-white px-3 py-1 rounded-full text-sm font-semibold">
                    {property.type}
                </div>
            </div>
            <div className="p-8">
                <h2 className="font-playfair text-3xl font-bold text-stone-800 mb-2">{property.title}</h2>
                <p className="text-stone-600 text-lg">{property.location}</p>
                <p className="text-stone-500 text-sm mt-1">{property.address}</p>
                <div className="font-bold text-3xl text-stone-800">{property.price}</div>
                <div className="mb-8">
                    <h3 className="font-playfair text-xl font-semibold text-stone-800 mb-3">Description</h3>
                    <p className="text-stone-600 leading-relaxed">{property.description}</p>
                </div>
                <div className="mb-8">
                    <h3 className="font-playfair text-xl font-semibold text-stone-800 mb-3">Features & Amenities</h3>
                    <ul className="list-disc pl-5">
                        {property.features.map((feature, index) => (
                            <li key={index} className="text-stone-600">{feature}</li>
                        ))}
                    </ul>
                </div>
            </div>
        </div>
    );
};

export default PropertyDetails;
