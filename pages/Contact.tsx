
import React from 'react';

const Contact: React.FC = () => {
  return (
    <div className="container mx-auto px-4 py-16 animate-fade-in">
      <header className="mb-12 text-center">
        <h2 className="text-4xl font-black text-gray-800 mb-4">דברו איתנו! ✉️</h2>
        <p className="text-gray-600 text-lg">יש לכם שאלה? רעיון מעניין? אנחנו כאן לכל דבר.</p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start max-w-6xl mx-auto">
        {/* Form */}
        <div className="bg-white p-8 md:p-12 rounded-[3rem] shadow-2xl border-t-8 border-cyan-400">
          <form className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-gray-700 font-bold mb-2">שם מלא</label>
                <input type="text" className="w-full bg-gray-50 border-2 border-gray-100 rounded-xl px-4 py-3 focus:border-cyan-400 focus:outline-none transition" placeholder="ישראל ישראלי" />
              </div>
              <div>
                <label className="block text-gray-700 font-bold mb-2">אימייל</label>
                <input type="email" className="w-full bg-gray-50 border-2 border-gray-100 rounded-xl px-4 py-3 focus:border-cyan-400 focus:outline-none transition" placeholder="name@email.com" />
              </div>
            </div>
            <div>
              <label className="block text-gray-700 font-bold mb-2">נושא הפנייה</label>
              <select className="w-full bg-gray-50 border-2 border-gray-100 rounded-xl px-4 py-3 focus:border-cyan-400 focus:outline-none transition">
                <option>שאלה כללית</option>
                <option>הרשמה לתוכנית</option>
                <option>דיווח על היעדרות</option>
                <option>הצעה לשיתוף פעולה</option>
              </select>
            </div>
            <div>
              <label className="block text-gray-700 font-bold mb-2">ההודעה שלכם</label>
              <textarea rows={4} className="w-full bg-gray-50 border-2 border-gray-100 rounded-xl px-4 py-3 focus:border-cyan-400 focus:outline-none transition" placeholder="איך נוכל לעזור?"></textarea>
            </div>
            <button className="w-full bg-cyan-500 hover:bg-cyan-600 text-white font-black py-4 rounded-xl shadow-lg transition transform active:scale-95">
              שליחת הודעה
            </button>
          </form>
        </div>

        {/* Info & Map */}
        <div className="space-y-8">
          <div className="bg-white p-8 rounded-3xl shadow-lg border-2 border-gray-50">
            <h3 className="text-2xl font-bold mb-6 text-cyan-600">איך מוצאים אותנו? 📍</h3>
            <div className="space-y-4">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-cyan-100 rounded-lg flex items-center justify-center text-cyan-600 shrink-0">📍</div>
                <div>
                  <h4 className="font-bold text-gray-800">כתובת:</h4>
                  <p className="text-gray-600">התחדשות 8, שכונת מעו"ף, חריש</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center text-green-600 shrink-0">📞</div>
                <div>
                  <h4 className="font-bold text-gray-800">טלפון:</h4>
                  <p className="text-gray-600">04-600-1234</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-yellow-100 rounded-lg flex items-center justify-center text-yellow-600 shrink-0">🕒</div>
                <div>
                  <h4 className="font-bold text-gray-800">שעות פעילות:</h4>
                  <p className="text-gray-600">א'-ה' | 14:00 - 19:00</p>
                </div>
              </div>
            </div>
          </div>

          <div className="h-64 bg-gray-200 rounded-3xl overflow-hidden shadow-inner relative border-2 border-white">
             {/* Map Placeholder */}
             <div className="absolute inset-0 bg-cyan-50 flex flex-col items-center justify-center text-cyan-300 p-4 text-center">
                <div className="text-5xl mb-2">🗺️</div>
                <p className="font-bold">המרכז עבר לשכונת מעו"ף החדשה!</p>
                <p className="text-xs text-cyan-400 mt-1 italic">רחוב התחדשות 8</p>
             </div>
             {/* Simple visual map style overlay */}
             <div className="absolute top-1/2 left-1/3 w-6 h-6 bg-red-500 rounded-full animate-bounce shadow-lg border-4 border-white z-10"></div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
