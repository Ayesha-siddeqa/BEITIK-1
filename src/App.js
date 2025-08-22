import React from 'react';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Rentals from './pages/Rentals';
import Sales from './pages/Sales';
import ShortStays from './pages/ShortStays';
import About from './pages/About';
import PostProperty from './pages/PostProperty';

function App() {
    return (
        <Router>
            <Navbar />
            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/rentals" element={<Rentals />} />
                <Route path="/sales" element={<Sales />} />
                <Route path="/short-stays" element={<ShortStays />} />
                <Route path="/about" element={<About />} />
                <Route path="/post-property" element={<PostProperty />} />
            </Routes>
            <Footer />
        </Router>
    );
}

export default App;
