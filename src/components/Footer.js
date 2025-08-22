import React from 'react';

const Footer = () => {
    return (
        <footer className="bg-stone-800 text-stone-200 py-16">
            <div className="max-w-7xl mx-auto px-6 lg:px-8">
                <div className="grid md:grid-cols-4 gap-8">
                    <div>
                        <div className="font-playfair text-3xl font-bold mb-4">Beitik</div>
                        <p className="text-stone-400 mb-4">Luxury properties and exclusive experiences for discerning clients worldwide.</p>
                    </div>
                    <div>
                        <h4 className="font-semibold text-lg mb-4 text-stone-200">Services</h4>
                        <ul className="space-y-2 text-stone-400">
                            <li><a href="#" className="hover:text-green-400">Property Rentals</a></li>
                            <li><a href="#" className="hover:text-green-400">Property Sales</a></li>
                            <li><a href="#" className="hover:text-green-400">Short Stays</a></li>
                        </ul>
                    </div>
                    <div>
                        <h4 className="font-semibold text-lg mb-4 text-stone-200">Company</h4>
                        <ul className="space-y-2 text-stone-400">
                            <li><a href="#" className="hover:text-green-400">About Us</a></li>
                            <li><a href="#" className="hover:text-green-400">Our Team</a></li>
                        </ul>
                    </div>
                    <div>
                        <h4 className="font-semibold text-lg mb-4 text-stone-200">Contact</h4>
                        <ul className="space-y-2 text-stone-400">
                            <li>📧 hello@beitik.com</li>
                            <li>📞 +1 (555) 123-4567</li>
                        </ul>
                    </div>
                </div>
                <div className="border-t border-stone-700 mt-12 pt-8 text-center text-stone-400">
                    <p>&copy; 2024 Beitik. All rights reserved.</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
