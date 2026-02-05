
import React from 'react';
import { StaffMember } from '../types';

const staff: StaffMember[] = [
  { id: '1', name: 'מיכל ישראלי', role: 'מנהלת המרכז', image: 'https://picsum.photos/id/64/400/400', bio: 'מומחית בחינוך מחוננים עם ניסיון של מעל 15 שנה.' },
  { id: '2', name: 'יוסי כהן', role: 'רכז מדעי המחשב', image: 'https://picsum.photos/id/91/400/400', bio: 'אוהב רובוטים, קוד ופיצה. מאמין שכל ילד יכול לתכנת.' },
  { id: '3', name: 'ד"ר דנה לוי', role: 'מדריכת ביולוגיה', image: 'https://picsum.photos/id/177/400/400', bio: 'חוקרת את עולם הטבע ומביאה את המעבדה לכיתה.' },
  { id: '4', name: 'אמיר שקד', role: 'מורה לאמנות ויצירה', image: 'https://picsum.photos/id/342/400/400', bio: 'אמן רב-תחומי המתמחה בשילוב טכנולוגיה ואמנות.' },
];

const Staff: React.FC = () => {
  return (
    <div className="container mx-auto px-4 py-16 animate-fade-in">
      <header className="mb-16 text-center">
        <h2 className="text-4xl font-black text-gray-800 mb-4">הצוות שלנו 👋</h2>
        <p className="text-gray-600 text-lg max-w-2xl mx-auto">
          הכירו את האנשים שמלווים את התלמידים שלנו במסע הגילוי והלמידה שלהם. צוות מקצועי, יצירתי ומלא תשוקה.
        </p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
        {staff.map((member) => (
          <div key={member.id} className="group flex flex-col items-center">
            <div className="relative mb-6">
              <div className="absolute inset-0 bg-cyan-400 rounded-full scale-0 group-hover:scale-105 transition-transform duration-300"></div>
              <img 
                src={member.image} 
                alt={member.name} 
                className="w-48 h-48 object-cover rounded-full border-4 border-white shadow-xl relative z-10"
              />
            </div>
            <h3 className="text-2xl font-bold text-gray-800 mb-1">{member.name}</h3>
            <span className="text-cyan-600 font-bold mb-4">{member.role}</span>
            <p className="text-gray-500 text-center leading-relaxed">
              {member.bio}
            </p>
          </div>
        ))}
      </div>

      <div className="mt-20 text-center p-12 bg-white rounded-[3rem] shadow-2xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-32 h-32 bg-yellow-100 rounded-full -mr-16 -mt-16"></div>
        <div className="absolute bottom-0 left-0 w-24 h-24 bg-cyan-100 rounded-full -ml-12 -mb-12"></div>
        
        <h3 className="text-3xl font-bold mb-4 relative z-10">רוצים להצטרף אלינו?</h3>
        <p className="text-gray-600 mb-8 relative z-10 max-w-xl mx-auto">
          מרכז מו"ח תמיד מחפש מדריכים יצירתיים שרוצים להשפיע וללמד בדרך אחרת.
        </p>
        <button className="bg-cyan-500 hover:bg-cyan-600 text-white font-bold py-3 px-10 rounded-full shadow-lg transition transform hover:scale-105 relative z-10">
          שליחת קורות חיים
        </button>
      </div>
    </div>
  );
};

export default Staff;
