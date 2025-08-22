import React, { useState } from 'react';

const LanguageSelector = () => {
    const [currentLang, setCurrentLang] = useState('EN');

    const changeLanguage = (lang) => {
        setCurrentLang(lang);
        // Add logic to change the language of the app
    };

    return (
        <div className="dropdown">
            <button className="flex items-center space-x-2 text-stone-700 hover:text-green-700">
                <span>{currentLang}</span>
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path>
                </svg>
            </button>
            <div className="dropdown-content">
                <button onClick={() => changeLanguage('EN')} className="block px-4 py-2 text-stone-700 hover:bg-stone-100">English</button>
                <button onClick={() => changeLanguage('FR')} className="block px-4 py-2 text-stone-700 hover:bg-stone-100">Français</button>
                <button onClick={() => changeLanguage('AR')} className="block px-4 py-2 text-stone-700 hover:bg-stone-100">العربية</button>
            </div>
        </div>
    );
};

export default LanguageSelector;
