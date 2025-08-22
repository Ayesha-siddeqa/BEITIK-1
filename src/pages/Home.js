import React from 'react';
import SearchCard from '../components/SearchCard';

const Home = () => {
    return (
        <div>
            <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
                <img src="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?ixlib=rb-4.0.3&auto=format&fit=crop&w=2075&q=80" alt="Luxury property" className="absolute inset-0 w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-br from-stone-900/70 via-stone-800/60 to-green-900/70"></div>
                <div className="relative z-10 max-w-7xl mx-auto px-6">
                    <h1 className="font-playfair text-5xl md:text-6xl font-bold text-white">Luxury Living <span className="block text-stone-200">Redefined</span></h1>
                    <p className="text-xl md:text-2xl mb-8 text-stone-200">Discover exceptional properties for rent, sale, and exclusive short stays in Algeria</p>
                    <SearchCard />
                </div>
            </section>
        </div>
    );
};

export default Home;
