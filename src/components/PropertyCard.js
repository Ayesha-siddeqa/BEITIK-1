import React from 'react';

const PropertyCard = ({ property, onClick }) => {
    return (
        <div className="property-card bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all cursor-pointer" onClick={onClick}>
            <div className="h-64 overflow-hidden relative">
                <img src={property.image} alt={property.title} className="property-image w-full h-full object-cover" />
                <div className="absolute top-4 right-4 bg-green-600 text-white px-3 py-1 rounded-full text-sm font-semibold">
                    {property.type}
                </div>
            </div>
            <div className="p-6">
                <h3 className="font-playfair text-xl font-semibold text-stone-800 mb-2">{property.title}</h3>
                <p className="text-stone-600 mb-4">{property.location}</p>
                <div className="flex justify-between items-center">
                    <span className="font-bold text-2xl text-stone-800">{property.price}</span>
                    <button className="text-green-700 hover:text-green-800 font-semibold">View Details →</button>
                </div>
            </div>
        </div>
    );
};

export default PropertyCard;
