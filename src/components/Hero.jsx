import { useState } from 'react';
import { Play, ChevronDown } from 'lucide-react';

export default function Hero() {
  const [videoOpen, setVideoOpen] = useState(false);
  
  // You can replace this URL with your actual video file path (e.g., /videos/hero-bg.mp4)
  const videoSource = "https://assets.mixkit.co/videos/preview/mixkit-modern-apartment-living-room-interior-design-2200-large.mp4";

  return (
    <section id="home" className="relative w-full h-screen min-h-[600px] overflow-hidden">
      {/* Background Media */}
      <div className="absolute inset-0">
        {/* Video Backdrop */}
        <video
          autoPlay
          muted
          loop
          playsInline
          className="w-full h-full object-cover"
          poster="https://images.unsplash.com/photo-1582407947304-fd86f028f716?w=1920&q=80"
        >
          <source src={videoSource} type="video/mp4" />
          {/* Fallback Image */}
          <img
            src="https://images.unsplash.com/photo-1582407947304-fd86f028f716?w=1920&q=80"
            alt="Luxury home in Goa"
            className="w-full h-full object-cover"
          />
        </video>
        <div className="absolute inset-0 bg-black/45" />
      </div>

      {/* Content */}
      <div className="relative z-10 h-full flex flex-col items-center justify-center text-center px-6">
        <span className="text-primary-light text-xs tracking-[0.3em] uppercase font-body mb-6 block">
          North Goa, India
        </span>
        <h1 className="font-serif text-white text-5xl md:text-7xl lg:text-8xl font-light leading-tight mb-6 max-w-4xl">
          Escape to the Sea
        </h1>
        <p className="text-white/80 font-body text-sm md:text-base tracking-wide max-w-xl mb-10 leading-relaxed font-light">
          With over a decade of experience across more than 1,000 homes, we build
          residences in Goa with passion, integrity and aesthetic detail.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row items-center gap-4 mb-16">
          <a
            href="#homes"
            className="bg-primary text-white text-[11px] tracking-[0.25em] uppercase font-body font-medium px-10 py-4 hover:bg-primary-dark transition-colors duration-300"
          >
            Explore Homes
          </a>
          <button
            onClick={() => setVideoOpen(true)}
            className="flex items-center gap-3 text-white text-[11px] tracking-[0.25em] uppercase font-body font-medium border border-white/60 px-8 py-4 hover:border-white hover:bg-white/10 transition-all duration-300"
          >
            <Play size={14} fill="white" />
            Watch Film
          </button>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-bounce">
          <ChevronDown size={20} className="text-white/60" />
        </div>
      </div>

      {/* Stats Bar */}
      <div className="absolute bottom-0 left-0 right-0 bg-white/10 backdrop-blur-sm border-t border-white/20">
        <div className="max-w-5xl mx-auto px-6 py-4 grid grid-cols-3 divide-x divide-white/20">
          {[
            { num: '1000+', label: 'Homes Delivered' },
            { num: '10+', label: 'Years Experience' },
            { num: '5', label: 'Active Projects' },
          ].map((stat) => (
            <div key={stat.label} className="text-center px-4">
              <div className="font-serif text-white text-2xl md:text-3xl font-light">{stat.num}</div>
              <div className="text-white/70 text-[10px] tracking-widest uppercase font-body mt-1">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Video Modal */}
      {videoOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4"
          onClick={() => setVideoOpen(false)}
        >
          <div className="relative w-full max-w-4xl aspect-video bg-black" onClick={(e) => e.stopPropagation()}>
            <button
              onClick={() => setVideoOpen(false)}
              className="absolute -top-10 right-0 text-white text-sm tracking-widest uppercase font-body hover:text-primary-light transition-colors"
            >
              Close ✕
            </button>
            <div className="w-full h-full flex items-center justify-center">
              <p className="text-white/60 font-body text-sm">Video presentation would play here</p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
