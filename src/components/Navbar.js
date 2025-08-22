import React from 'react';
import { Link } from 'react-router-dom';
import LanguageSelector from './LanguageSelector';

const Navbar = () => {
    return (
        <nav className="fixed w-full z-10 bg-stone-50/90 backdrop-blur-md shadow-sm">
            <div className="max-w-7xl mx-auto px-6 lg:px-8">
                <div className="flex justify-between items-center h-20">
                    <div className="font-playfair text-3xl font-bold text-stone-800 cursor-pointer">
                        <Link to="/">Beitik</Link>
                    </div>
                    <div className="hidden md:flex space-x-8">
                        <Link to="/rentals" className="text-stone-700 hover:text-green-700">Rent</Link>
                        <Link to="/sales" className="text-stone-700 hover:text-green-700">Buy</Link>
                        <Link to="/short-stays" className="text-stone-700 hover:text-green-700">Short Stay</Link>
                        <Link to="/about" className="text-stone-700 hover:text-green-700">About</Link>
                    </div>
                    <div className="flex items-center space-x-4">
                        <LanguageSelector />
                        <button className="text-stone-700 hover:text-green-700">Login</button>
                        <Link to="/post-property" className="green-gradient text-white px-6 py-3 rounded-full">Post Your Property</Link>
                    </div>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
