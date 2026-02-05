
import React from 'react';

const About: React.FC = () => {
  return (
    <div className="container mx-auto px-4 py-16 animate-fade-in">
      <div className="max-w-4xl mx-auto">
        <header className="mb-12 text-center">
          <h2 className="text-4xl font-black text-gray-800 mb-6">סיפורו של מרכז מו"ח ✨</h2>
          <div className="w-24 h-2 bg-cyan-400 mx-auto rounded-full"></div>
        </header>

        <section className="bg-white p-8 md:p-12 rounded-[3rem] shadow-xl mb-12 relative overflow-hidden">
          <div className="relative z-10 leading-relaxed text-gray-700 text-lg space-y-6">
            <p className="font-bold text-2xl text-cyan-600 mb-4">
              מרכז מו"ח (מחוננים ומצטיינים) חריש הוא הלב הפועם של הלמידה המתקדמת בעיר.
            </p>
            <p>
              המרכז הוקם בשנת 2020 במטרה לתת מענה לתלמידי היסודי וחטיבות הביניים המראים יכולות גבוהות במיוחד ורצון עז לחקור וללמוד. אנחנו לא רק בית ספר - אנחנו מעבדה לחיים.
            </p>
            <p>
              התוכניות שלנו מתמקדות בפיתוח חשיבה מסדר גבוה, יצירתיות, פתרון בעיות ועבודת צוות. אנחנו מאמינים שכל ילד מחונן זקוק לסביבה שתאתגר אותו, תעורר בו סקרנות ותיתן לו את הכלים להפוך רעיון למציאות.
            </p>
          </div>
          <div className="absolute -bottom-8 -right-8 w-64 h-64 bg-cyan-50 rounded-full"></div>
        </section>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          <div className="bg-lime-50 p-8 rounded-3xl border-2 border-lime-100">
            <h3 className="text-2xl font-bold mb-4 text-lime-700">החזון שלנו 🎯</h3>
            <p className="text-gray-700">להיות מרכז מצוינות מוביל המטפח דור של חוקרים ומנהיגים המחוברים לקהילה ופועלים למען עתיד טוב יותר.</p>
          </div>
          <div className="bg-cyan-50 p-8 rounded-3xl border-2 border-cyan-100">
            <h3 className="text-2xl font-bold mb-4 text-cyan-700">הערכים שלנו ❤️</h3>
            <ul className="list-disc list-inside text-gray-700 space-y-2">
              <li>סקרנות ללא גבולות</li>
              <li>כבוד הדדי ושיח פתוח</li>
              <li>יצירתיות וחדשנות</li>
              <li>אחריות חברתית</li>
            </ul>
          </div>
        </div>

        <section className="text-center bg-gray-900 text-white p-12 rounded-[3rem] shadow-2xl">
          <h3 className="text-3xl font-bold mb-6">רוצים לבקר אותנו?</h3>
          <p className="mb-8 opacity-80 max-w-xl mx-auto">
            אנחנו תמיד שמחים לארח קהילות, הורים ותלמידים המעוניינים לשמוע עוד על התוכניות שלנו.
          </p>
          <button className="bg-cyan-400 hover:bg-cyan-300 text-cyan-950 font-black py-4 px-12 rounded-2xl transition shadow-xl">
            תאמו ביקור עכשיו
          </button>
        </section>
      </div>
    </div>
  );
};

export default About;
