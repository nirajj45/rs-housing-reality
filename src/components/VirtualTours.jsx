import React, { useState } from 'react';
import { Eye, Video, Maximize, Play, Sparkles, CheckCircle2 } from 'lucide-react';

export default function VirtualTours() {
  const [selectedRoomIndex, setSelectedRoomIndex] = useState(0);

  const rooms = [
    {
      name: "Grand Living Lounge",
      subtitle: "Italian Marble Flooring & Double-Height 11ft Ceilings",
      image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1600&q=80",
      description: "Expansive living spaces designed for effortless hosting, featuring floor-to-ceiling acoustic glass walls overlooking Baner Hills."
    },
    {
      name: "Master Suite & Walk-In Wardrobe",
      subtitle: "Hardwood Engineered Timber & En-Suite Spa Bath",
      image: "https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?auto=format&fit=crop&w=1600&q=80",
      description: "Private sanctuary fitted with smart lighting scenes, motorized blackout shades, and designer Kohler/Grohe sanitary fittings."
    },
    {
      name: "270° Panoramic Sky Terrace",
      subtitle: "Private Plunge Deck & Outdoor Lounge",
      image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1600&q=80",
      description: "Seamless indoor-to-outdoor transition extending your living space with weatherproof deck tiles and lush planters."
    },
    {
      name: "Rooftop Infinity Pool & Clubhouse",
      subtitle: "Temperature Controlled Horizon Pool",
      image: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1600&q=80",
      description: "Resort-style recreational floor complete with private cabanas, sunset cocktail lounge, and wellness hydrotherapy jets."
    }
  ];

  const currentRoom = rooms[selectedRoomIndex];

  return (
    <section id="virtual-tours" className="py-20 bg-cream-50 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-12">
          <span className="text-gold-600 text-xs font-bold uppercase tracking-widest bg-gold-500/10 px-3 py-1 rounded border border-gold-500/20">
            Immersive 3D Experience
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold font-serif text-navy-900">
            360° Virtual Walkthrough Gallery
          </h2>
          <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
            Experience our sample show apartments and lifestyle spaces from the comfort of your home before scheduling your site visit.
          </p>
        </div>

        {/* Room Switcher Pills */}
        <div className="flex flex-wrap justify-center gap-2 mb-8">
          {rooms.map((room, idx) => (
            <button
              key={idx}
              onClick={() => setSelectedRoomIndex(idx)}
              className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all ${
                selectedRoomIndex === idx
                  ? 'bg-navy-900 text-white shadow-md border border-navy-800 scale-105'
                  : 'bg-white text-navy-800 hover:bg-slate-100 border border-slate-200'
              }`}
            >
              {room.name.split('&')[0]}
            </button>
          ))}
        </div>

        {/* Viewport Frame */}
        <div className="relative bg-navy-950 rounded-3xl overflow-hidden shadow-luxury border border-slate-300 group">
          <div className="relative h-[450px] sm:h-[550px] w-full overflow-hidden">
            <img
              src={currentRoom.image}
              alt={currentRoom.name}
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-navy-950 via-navy-950/30 to-transparent" />

            {/* Simulated 360 Interactive Badge */}
            <div className="absolute top-6 left-6 bg-navy-900/90 text-gold-300 text-xs font-bold px-3.5 py-1.5 rounded-full border border-gold-500/40 backdrop-blur-md flex items-center gap-2 shadow-lg">
              <Eye className="w-4 h-4 text-gold-400 animate-pulse" />
              <span>360° Virtual Tour Active</span>
            </div>

            {/* Room Caption Card */}
            <div className="absolute bottom-6 left-6 right-6 sm:left-8 sm:right-auto sm:max-w-xl bg-navy-900/95 backdrop-blur-md p-6 rounded-2xl border border-gold-500/30 shadow-2xl text-white space-y-2">
              <span className="text-[11px] font-mono text-gold-400 uppercase font-bold tracking-wider">
                {currentRoom.subtitle}
              </span>
              <h3 className="text-xl sm:text-2xl font-bold font-serif">
                {currentRoom.name}
              </h3>
              <p className="text-slate-300 text-xs sm:text-sm font-light leading-relaxed">
                {currentRoom.description}
              </p>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
