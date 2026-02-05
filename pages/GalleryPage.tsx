
import React, { useState } from 'react';
import { GalleryItem } from '../types';

const galleryItems: GalleryItem[] = [
  { id: '1', url: 'https://picsum.photos/id/101/800/600', title: 'שיעור רובוטיקה', type: 'image' },
  { id: '2', url: 'https://picsum.photos/id/102/800/600', title: 'הפסקה פעילה', type: 'image' },
  { id: '3', url: 'https://picsum.photos/id/103/800/600', title: 'ניסויים בכימיה', type: 'image' },
  { id: '4', url: 'https://picsum.photos/id/104/800/600', title: 'תחרות שחמט', type: 'image' },
  { id: '5', url: 'https://picsum.photos/id/106/800/600', title: 'סדנת כתיבה', type: 'image' },
  { id: '6', url: 'https://picsum.photos/id/107/800/600', title: 'בניית דגמים', type: 'image' },
  { id: '7', url: 'https://picsum.photos/id/108/800/600', title: 'יום פתוח', type: 'image' },
  { id: '8', url: 'https://picsum.photos/id/109/800/600', title: 'משחק תפקידים', type: 'image' },
];

const GalleryPage: React.FC = () => {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  return (
    <div className="container mx-auto px-4 py-16 animate-fade-in">
      <header className="mb-12 text-center">
        <h2 className="text-4xl font-black text-gray-800 mb-4">הגלריה שלנו 📸</h2>
        <p className="text-gray-600 text-lg">רגעים קטנים של גילוי, למידה והרבה חיוכים.</p>
      </header>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {galleryItems.map((item) => (
          <div 
            key={item.id} 
            className="group relative h-64 overflow-hidden rounded-2xl cursor-pointer shadow-lg"
            onClick={() => setSelectedImage(item.url)}
          >
            <img 
              src={item.url} 
              alt={item.title} 
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-4">
              <span className="text-white font-bold">{item.title}</span>
            </div>
          </div>
        ))}
      </div>

      {/* Lightbox */}
      {selectedImage && (
        <div 
          className="fixed inset-0 z-[100] bg-black/90 flex items-center justify-center p-4 animate-in fade-in duration-300"
          onClick={() => setSelectedImage(null)}
        >
          <div className="relative max-w-4xl w-full">
            <button 
              className="absolute -top-12 right-0 text-white text-4xl hover:text-cyan-400"
              onClick={() => setSelectedImage(null)}
            >
              ×
            </button>
            <img src={selectedImage} alt="Selected" className="w-full h-auto rounded-lg shadow-2xl" />
          </div>
        </div>
      )}

      {/* Video Section */}
      <section className="mt-20">
        <h3 className="text-2xl font-bold mb-8 flex items-center gap-3">
          <span className="text-red-500">🎥</span>
          סרטונים מהפעילויות
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="bg-black aspect-video rounded-3xl overflow-hidden shadow-xl relative group">
            <img src="https://picsum.photos/id/2/800/450" className="w-full h-full object-cover opacity-60" alt="Video cover" />
            <div className="absolute inset-0 flex items-center justify-center">
               <button className="w-16 h-16 bg-white/30 backdrop-blur-md rounded-full flex items-center justify-center border border-white/50 group-hover:scale-110 transition">
                <div className="w-0 h-0 border-t-[10px] border-t-transparent border-l-[18px] border-l-white border-b-[10px] border-b-transparent ml-1"></div>
               </button>
            </div>
            <div className="absolute bottom-4 right-4 text-white font-bold">סרטון סוף סמסטר א'</div>
          </div>
          <div className="bg-black aspect-video rounded-3xl overflow-hidden shadow-xl relative group">
            <img src="https://picsum.photos/id/3/800/450" className="w-full h-full object-cover opacity-60" alt="Video cover" />
            <div className="absolute inset-0 flex items-center justify-center">
               <button className="w-16 h-16 bg-white/30 backdrop-blur-md rounded-full flex items-center justify-center border border-white/50 group-hover:scale-110 transition">
                <div className="w-0 h-0 border-t-[10px] border-t-transparent border-l-[18px] border-l-white border-b-[10px] border-b-transparent ml-1"></div>
               </button>
            </div>
            <div className="absolute bottom-4 right-4 text-white font-bold">הצגת פרויקט גמר - רובוטיקה</div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default GalleryPage;
