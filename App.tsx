
import React, { useState } from 'react';
import { HashRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom';
import Home from './pages/Home';
import About from './pages/About';
import Staff from './pages/Staff';
import Events from './pages/Events';
import GalleryPage from './pages/GalleryPage';
import Contact from './pages/Contact';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();

  const navItems = [
    { path: '/', label: 'בית' },
    { path: '/about', label: 'אודותינו' },
    { path: '/events', label: 'לוח אירועים' },
    { path: '/gallery', label: 'גלריה' },
    { path: '/staff', label: 'הצוות שלנו' },
    { path: '/contact', label: 'צור קשר' },
  ];

  const isActive = (path: string) => location.pathname === path;

  return (
    <header className="sticky top-0 z-50 bg-white shadow-md border-b-4 border-cyan-400">
      <div className="container mx-auto px-4 py-2 flex justify-between items-center">
        {/* Logos Section */}
        <div className="flex items-center gap-4">
          <Link to="/" className="flex items-center gap-3 group">
            {/* Center Logo */}
            <div className="w-12 h-12 bg-cyan-100 rounded-full flex items-center justify-center group-hover:rotate-12 transition-transform duration-300 border-2 border-cyan-200">
              <span className="text-2xl font-bold text-cyan-600">🧠</span>
            </div>
            
            {/* Vertical Divider */}
            <div className="h-10 w-px bg-gray-200 hidden sm:block"></div>
            
            {/* Municipality Logo Placeholder */}
            <div className="hidden sm:flex flex-col items-center justify-center">
               <div className="w-10 h-10 bg-gray-50 rounded flex items-center justify-center border border-gray-100 p-1">
                  <span className="text-[8px] font-black text-gray-400 text-center leading-tight">לוגו<br/>עיריית חריש</span>
               </div>
            </div>
            
            <div className="flex flex-col">
              <h1 className="text-xl font-black text-cyan-600 leading-tight">מרכז מו"ח</h1>
              <span className="text-[10px] font-bold text-gray-500 uppercase tracking-widest leading-none">חריש • מחוננים ומצטיינים</span>
            </div>
          </Link>
        </div>

        {/* Desktop Nav */}
        <nav className="hidden md:flex gap-6">
          {navItems.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className={`font-bold transition-colors ${
                isActive(item.path) 
                ? 'text-cyan-600 border-b-2 border-cyan-600' 
                : 'text-gray-600 hover:text-cyan-500'
              }`}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        {/* Mobile Toggle */}
        <button 
          className="md:hidden text-cyan-600"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={isMenuOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16m-7 6h7"} />
          </svg>
        </button>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden bg-white border-t p-4 flex flex-col gap-4">
          {navItems.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              onClick={() => setIsMenuOpen(false)}
              className={`font-bold text-lg ${isActive(item.path) ? 'text-cyan-600' : 'text-gray-600'}`}
            >
              {item.label}
            </Link>
          ))}
        </div>
      )}
    </header>
  );
};

const Footer = () => (
  <footer className="bg-white border-t-4 border-lime-400 mt-12 py-8">
    <div className="container mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-6 text-center md:text-right">
      <div className="flex flex-col items-center md:items-start gap-1">
        <h2 className="text-lg font-bold text-cyan-600">מרכז מו"ח חריש</h2>
        <p className="text-gray-500 text-sm">התחדשות 8, שכונת מעו"ף, חריש</p>
      </div>
      <div className="flex gap-4">
        <div className="w-10 h-10 bg-cyan-100 rounded-lg flex items-center justify-center text-cyan-600 hover:scale-110 transition cursor-pointer">f</div>
        <div className="w-10 h-10 bg-pink-100 rounded-lg flex items-center justify-center text-pink-600 hover:scale-110 transition cursor-pointer">ig</div>
        <div className="w-10 h-10 bg-red-100 rounded-lg flex items-center justify-center text-red-600 hover:scale-110 transition cursor-pointer">yt</div>
      </div>
      <div className="text-gray-400 text-xs">
        © כל הזכויות שמורות למרכז מו"ח חריש - עיריית חריש
      </div>
    </div>
  </footer>
);

const App: React.FC = () => {
  return (
    <Router>
      <div className="flex flex-col min-h-screen">
        <Header />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/staff" element={<Staff />} />
            <Route path="/events" element={<Events />} />
            <Route path="/gallery" element={<GalleryPage />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
};

export default App;
