import React, { useState } from 'react';
import { Star, Quote, ChevronLeft, ChevronRight, CheckCircle2, MapPin, Sparkles } from 'lucide-react';

export default function Testimonials() {
  const testimonials = [
    {
      id: 1,
      name: "Sachin & Neha Kulkarni",
      role: "Residents, Charholi Budruk",
      project: "New 2 BHK Builder Flat Purchase",
      locality: "Charholi Budruk, Pune",
      initials: "SK",
      rating: 5,
      quote: "Rahul Kashid & Sachin Shinde helped us compare 3 ongoing builder projects in Charholi Budruk. Their advice on floor plan efficiency and developer credibility was completely transparent. We got the best deal without any hassle!"
    },
    {
      id: 2,
      name: "Amit & Swapna Joshi",
      role: "IT Professional & Educator",
      project: "New Commercial Shop Booking",
      locality: "Charholi (Bk), Pune",
      initials: "AJ",
      rating: 5,
      quote: "We wanted to buy a main road facing commercial shop in Charholi from a builder. Rahul Kashid guided us through builder payment milestones, negotiated developer terms, and verified RERA paperwork."
    },
    {
      id: 3,
      name: "Rahul & Priya Deshmukh",
      role: "PCMC Industrial Executive",
      project: "New 3 BHK Builder Flat Purchase",
      locality: "Charholi (Bk), Pune",
      initials: "RD",
      rating: 5,
      quote: "The complimentary doorstep pickup for builder site visits was so helpful. RS Housing Reality handled all title verifications and helped us secure our new 3 BHK in Charholi (Bk) with zero processing fees on bank loan approval."
    },
    {
      id: 4,
      name: "Mahesh & Swati Patil",
      role: "Charholi Homebuyer",
      project: "New 1 BHK Builder Flat Purchase",
      locality: "Charholi Budruk, Pune",
      initials: "MP",
      rating: 5,
      quote: "Extremely professional consultancy firm in Charholi. They listened to our budget limits and matched us with an excellent new builder project near the upcoming Ring Road corridor. Honest and reliable team!"
    }
  ];

  const [currentIndex, setCurrentIndex] = useState(0);

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  const current = testimonials[currentIndex];

  return (
    <section className="py-20 bg-mesh-fresh relative overflow-hidden text-slate-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <span className="inline-flex items-center gap-1.5 text-amber-900 text-xs font-extrabold uppercase tracking-widest bg-amber-100 px-3.5 py-1 rounded-full border border-amber-300">
            <Sparkles className="w-3.5 h-3.5 text-amber-700" /> Charholi Homebuyer Feedback
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold font-serif text-slate-950">
            Trusted by <span className="gold-gradient-text">20+ Charholi Families</span>
          </h2>
          <p className="text-slate-900 text-base font-semibold leading-relaxed">
            Real feedback from buyers who purchased new builder flats and commercial shops in Charholi Budruk (Bk) with RS Housing Reality.
          </p>
        </div>

        {/* Testimonial Card (High contrast crisp white card) */}
        <div className="max-w-4xl mx-auto">
          <div className="bg-white rounded-3xl p-8 sm:p-12 border border-slate-300 shadow-fresh relative hover:shadow-fresh-hover transition-all duration-300">
            <Quote className="w-16 h-16 text-amber-500/20 absolute top-6 right-6 pointer-events-none" />

            <div className="flex flex-col md:flex-row gap-8 items-center">
              
              {/* Clean Initials Badge */}
              <div className="flex-shrink-0 text-center space-y-3">
                <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-2xl bg-gradient-to-br from-amber-500 to-amber-600 text-slate-950 flex items-center justify-center font-serif font-extrabold text-2xl sm:text-3xl shadow-md mx-auto border border-amber-400/50">
                  {current.initials}
                </div>
                <div className="flex justify-center gap-1">
                  {[...Array(current.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-amber-500 text-amber-500" />
                  ))}
                </div>
              </div>

              {/* High Contrast Text Feedback */}
              <div className="space-y-4 text-center md:text-left flex-1">
                <p className="text-slate-950 text-base sm:text-lg italic font-serif font-bold leading-relaxed">
                  "{current.quote}"
                </p>

                <div className="pt-3 border-t border-slate-200 space-y-1">
                  <h4 className="text-lg font-extrabold text-slate-950">{current.name}</h4>
                  <p className="text-xs text-amber-800 font-extrabold">{current.role}</p>
                  <div className="inline-flex items-center gap-1 text-[11px] text-slate-900 font-bold mt-1">
                    <MapPin className="w-3.5 h-3.5 text-amber-600" /> {current.project} ({current.locality})
                  </div>
                </div>
              </div>

            </div>

            {/* Navigation Controls */}
            <div className="flex justify-between items-center pt-8 mt-8 border-t border-slate-200">
              <span className="text-xs text-slate-900 font-bold">
                {currentIndex + 1} of {testimonials.length} Verified Reviews
              </span>
              <div className="flex gap-2">
                <button
                  onClick={handlePrev}
                  className="p-2.5 rounded-xl bg-slate-100 hover:bg-amber-500 text-slate-950 transition-colors shadow-2xs font-extrabold"
                  aria-label="Previous review"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  onClick={handleNext}
                  className="p-2.5 rounded-xl bg-slate-100 hover:bg-amber-500 text-slate-950 transition-colors shadow-2xs font-extrabold"
                  aria-label="Next review"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
