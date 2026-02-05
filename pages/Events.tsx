
import React from 'react';
import { EventItem } from '../types';

const events: EventItem[] = [
  { id: '1', title: 'האקתון פיתוח משחקים', date: '15/05/2024', description: 'יום שלם של יצירה, קוד וכיף - בונים את המשחק הבא!', category: 'competition' },
  { id: '2', title: 'הרצאת אורח: חקר המוח', date: '22/05/2024', description: 'איך המוח שלנו לומד דברים חדשים? מפגש מרתק עם פרופ\' לוי.', category: 'workshop' },
  { id: '3', title: 'טיול למידה בטכניון', date: '01/06/2024', description: 'יוצאים לראות את המעבדות המתקדמות ביותר בישראל.', category: 'social' },
  { id: '4', title: 'מסיבת סוף שנה', date: '20/06/2024', description: 'חוגגים שנה של הישגים ויצירה יחד עם ההורים.', category: 'holiday' },
];

const Events: React.FC = () => {
  const getCategoryColor = (cat: string) => {
    switch (cat) {
      case 'workshop': return 'bg-blue-100 text-blue-700 border-blue-200';
      case 'competition': return 'bg-orange-100 text-orange-700 border-orange-200';
      case 'social': return 'bg-green-100 text-green-700 border-green-200';
      case 'holiday': return 'bg-purple-100 text-purple-700 border-purple-200';
      default: return 'bg-gray-100 text-gray-700 border-gray-200';
    }
  };

  return (
    <div className="container mx-auto px-4 py-16 animate-fade-in">
      <header className="mb-12 text-center">
        <h2 className="text-4xl font-black text-gray-800 mb-4">לוח אירועים 📅</h2>
        <p className="text-gray-600 text-lg">כל מה שקורה במרכז מו"ח במקום אחד. אל תפספסו!</p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {events.map((event) => (
          <div key={event.id} className="bg-white rounded-3xl p-6 shadow-lg border-2 border-transparent hover:border-cyan-400 transition-all flex flex-col">
            <span className={`self-start px-3 py-1 rounded-full text-xs font-bold border mb-4 ${getCategoryColor(event.category)}`}>
              {event.category === 'workshop' ? 'סדנה' : 
               event.category === 'competition' ? 'תחרות' : 
               event.category === 'holiday' ? 'חג' : 'חברתי'}
            </span>
            <span className="text-cyan-600 font-bold mb-2">{event.date}</span>
            <h3 className="text-xl font-bold text-gray-800 mb-3">{event.title}</h3>
            <p className="text-gray-500 text-sm mb-6 flex-grow leading-relaxed">
              {event.description}
            </p>
            <button className="w-full bg-gray-50 hover:bg-cyan-50 text-cyan-600 font-bold py-2 rounded-xl transition">
              הרשמה לאירוע
            </button>
          </div>
        ))}
      </div>

      <div className="mt-16 bg-white p-8 rounded-[2rem] shadow-xl border-l-8 border-cyan-400">
        <h3 className="text-2xl font-bold mb-4">חשוב לדעת 💡</h3>
        <ul className="space-y-3 text-gray-600">
          <li className="flex gap-3">
            <span className="text-cyan-400">●</span>
            <span>כל האירועים מתקיימים במרכז מו"ח החדש (רחוב התחדשות 8, שכונת מעו"ף) אלא אם צוין אחרת.</span>
          </li>
          <li className="flex gap-3">
            <span className="text-cyan-400">●</span>
            <span>מומלץ להגיע 10 דקות לפני תחילת הפעילות.</span>
          </li>
          <li className="flex gap-3">
            <span className="text-cyan-400">●</span>
            <span>תלמידים המעוניינים להציע אירוע מוזמנים לפנות למועצת התלמידים.</span>
          </li>
        </ul>
      </div>
    </div>
  );
};

export default Events;
