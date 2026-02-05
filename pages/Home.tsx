
import React from 'react';
import { Link } from 'react-router-dom';

const Home: React.FC = () => {
  return (
    <div className="animate-fade-in">
      {/* Hero Section */}
      <section className="relative h-[550px] flex items-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://picsum.photos/id/445/1600/900" 
            alt="Hero Background" 
            className="w-full h-full object-cover opacity-10"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-white via-transparent to-white"></div>
        </div>
        
        <div className="container mx-auto px-4 relative z-10 flex flex-col md:flex-row items-center gap-12">
          <div className="flex-1 text-right">
            <h2 className="text-4xl md:text-6xl font-black text-gray-800 mb-4 leading-tight">
              מקום לחלום, <br />
              <span className="text-cyan-500">ליצור ולגדול!</span>
            </h2>
            <p className="text-xl text-gray-600 mb-8 max-w-xl leading-relaxed">
              ברוכים הבאים למרכז מו"ח בחריש. כאן אנחנו מטפחים את דור העתיד של המדענים, האמנים והמנהיגים של ישראל דרך חוויה לימודית יוצאת דופן.
            </p>
            <div className="flex gap-4">
              <Link to="/about" className="bg-cyan-500 hover:bg-cyan-600 text-white font-bold py-3 px-8 rounded-full shadow-lg transform transition hover:-translate-y-1">
                מי אנחנו?
              </Link>
              <Link to="/events" className="bg-lime-400 hover:bg-lime-500 text-gray-800 font-bold py-3 px-8 rounded-full shadow-lg transform transition hover:-translate-y-1">
                מה קורה בקרוב?
              </Link>
            </div>
          </div>
          <div className="flex-1 hidden md:block">
            <div className="relative group">
              {/* Decorative background shapes */}
              <div className="w-80 h-80 bg-cyan-200 rounded-[3rem] rotate-6 absolute inset-0 group-hover:rotate-3 transition-transform duration-500"></div>
              <div className="w-80 h-80 bg-lime-200 rounded-[3rem] -rotate-3 absolute inset-0 group-hover:-rotate-6 transition-transform duration-500 opacity-50"></div>
              
              {/* The Video Element */}
              <div className="w-80 h-80 rounded-[3rem] relative z-10 shadow-2xl overflow-hidden border-4 border-white">
                <video 
                  autoPlay 
                  muted 
                  loop 
                  playsInline
                  className="w-full h-full object-cover"
                >
                  <source src="https://storage.googleapis.com/veo-public-previews/video_0.mp4" type="video/mp4" />
                  Your browser does not support the video tag.
                </video>
              </div>
              
              {/* Floating elements */}
              <div className="absolute -bottom-6 -right-6 bg-yellow-400 w-20 h-20 rounded-full flex items-center justify-center text-4xl z-20 shadow-lg animate-bounce">🚀</div>
              <div className="absolute -top-6 -left-6 bg-pink-400 w-16 h-16 rounded-full flex items-center justify-center text-3xl z-20 shadow-lg animate-pulse">💡</div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured News / Grid */}
      <section className="py-16 bg-white/60 backdrop-blur-sm">
        <div className="container mx-auto px-4">
          <h3 className="text-3xl font-bold text-center text-gray-800 mb-12">מה חדש במרכז?</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white p-6 rounded-2xl shadow-xl border-t-4 border-pink-400 hover:scale-105 transition-transform">
              <div className="text-4xl mb-4">🎨</div>
              <h4 className="text-xl font-bold mb-2">תערוכת אמנות דיגיטלית</h4>
              <p className="text-gray-600">התלמידים שלנו יצרו עולמות שלמים באמצעות בינה מלאכותית ותוכנות גרפיות מתקדמות.</p>
            </div>
            <div className="bg-white p-6 rounded-2xl shadow-xl border-t-4 border-yellow-400 hover:scale-105 transition-transform">
              <div className="text-4xl mb-4">🤖</div>
              <h4 className="text-xl font-bold mb-2">נבחרת הרובוטיקה</h4>
              <p className="text-gray-600">הנבחרת שלנו עלתה לגמר הארצי! בואו לראות את הרובוטים שהם בנו במו ידיהם.</p>
            </div>
            <div className="bg-white p-6 rounded-2xl shadow-xl border-t-4 border-cyan-400 hover:scale-105 transition-transform">
              <div className="text-4xl mb-4">🧪</div>
              <h4 className="text-xl font-bold mb-2">מעבדת חלל חדשה</h4>
              <p className="text-gray-600">קיבלנו ציוד חדש לתצפיות כוכבים ומחקר אסטרונומי. שיעורי הלילה מתחילים בקרוב!</p>
            </div>
          </div>
        </div>
      </section>

      {/* Video Highlight */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="bg-cyan-900 rounded-[3rem] overflow-hidden shadow-2xl flex flex-col lg:flex-row items-center">
            <div className="p-12 lg:w-1/2 text-white">
              <span className="bg-cyan-400 text-cyan-900 px-4 py-1 rounded-full text-sm font-bold mb-4 inline-block uppercase tracking-widest">צפו עכשיו</span>
              <h3 className="text-4xl font-bold mb-6 leading-tight">יום בחיים של תלמיד מו"ח</h3>
              <p className="text-cyan-100 text-lg mb-8 leading-relaxed">
                רוצים לדעת איך נראה יום של למידה מחוץ לקופסה? צפו בסרטון הקצר שהכינו תלמידי המגמה לתקשורת.
              </p>
              <button className="flex items-center gap-3 bg-white text-cyan-900 px-6 py-3 rounded-xl font-black hover:bg-cyan-50 transition shadow-lg">
                <svg className="w-6 h-6 fill-current" viewBox="0 0 20 20"><path d="M4.018 14L14.41 10 4.018 6z"/></svg>
                לסרטון המלא
              </button>
            </div>
            <div className="lg:w-1/2 h-80 lg:h-[450px] relative">
              <img src="https://picsum.photos/id/1/1200/800" className="w-full h-full object-cover opacity-50" alt="Video Placeholder" />
              <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                <div className="w-20 h-20 bg-white/20 backdrop-blur-md border border-white/50 rounded-full flex items-center justify-center cursor-pointer hover:scale-110 transition">
                  <div className="w-0 h-0 border-t-[15px] border-t-transparent border-l-[25px] border-l-white border-b-[15px] border-b-transparent ml-2"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
