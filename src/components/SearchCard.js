import React, { useState } from 'react';

const SearchCard = () => {
    const [searchType, setSearchType] = useState('buy');

    const handleSearchTypeChange = (type) => {
        setSearchType(type);
    };

    return (
        <div className="search-card rounded-xl p-4 text-left bg-white/20 backdrop-blur-lg shadow-xl max-w-sm border border-white/30">
            <h3 className="font-playfair text-lg font-bold text-white mb-3 text-center">Quick Search</h3>
            <div className="flex bg-white/10 rounded-lg p-1 mb-3">
                <button className={`search-tab-btn flex-1 py-2 px-2 rounded-md font-medium text-sm transition-all ${searchType === 'buy' ? 'active text-white' : 'text-white'}`} onClick={() => handleSearchTypeChange('buy')}>
                    Buy
                </button>
                <button className={`search-tab-btn flex-1 py-2 px-2 rounded-md font-medium text-sm transition-all ${searchType === 'rent' ? 'active text-white' : 'text-white'}`} onClick={() => handleSearchTypeChange('rent')}>
                    Rent
                </button>
                <button className={`search-tab-btn flex-1 py-2 px-2 rounded-md font-medium text-sm transition-all ${searchType === 'short-stay' ? 'active text-white' : 'text-white'}`} onClick={() => handleSearchTypeChange('short-stay')}>
                    Short Stay
                </button>
            </div>
            {/* Search Form based on searchType */}
            <div className="search-form">
                {searchType === 'buy' && (
                    <div>
                        <input type="text" placeholder="Location" className="w-full px-3 py-2 border border-white/30 bg-white/90 rounded-lg" />
                        <input type="number" placeholder="Max Price" className="w-full px-3 py-2 border border-white/30 bg-white/90 rounded-lg" />
                    </div>
                )}
                {searchType === 'rent' && (
                    <div>
                        <input type="text" placeholder="Location" className="w-full px-3 py-2 border border-white/30 bg-white/90 rounded-lg" />
                        <input type="number" placeholder="Max Rent" className="w-full px-3 py-2 border border-white/30 bg-white/90 rounded-lg" />
                    </div>
                )}
                {searchType === 'short-stay' && (
                    <div>
                        <input type="date" className="w-full px-3 py-2 border border-white/30 bg-white/90 rounded-lg" />
                        <input type="date" className="w-full px-3 py-2 border border-white/30 bg-white/90 rounded-lg" />
                    </div>
                )}
            </div>
            <button className="w-full green-gradient text-white py-2.5 rounded-lg font-semibold hover:opacity-90 transition-all shadow-lg text-sm mt-4">
                Search Properties
            </button>
        </div>
    );
};

export default SearchCard;
