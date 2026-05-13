import { useEffect, useRef, useState } from 'react';

const stats = [
  { num: 1.67, suffix: '+ Lakh', label: 'Trees Planted', icon: '🌳' },
  { num: 13.30, suffix: ' Crore Litres', label: 'Water Saved', icon: '💧' },
  { num: 455.20, suffix: ' Tonnes', label: 'Waste Responsibly Managed', icon: '♻️' },
];

function useCountUp(target, duration = 2000, start = false) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!start) return;
    let startTime = null;
    const step = (timestamp) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      setCount(+(progress * target).toFixed(2));
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [target, duration, start]);
  return count;
}

function StatCard({ num, suffix, label, icon, animate }) {
  const count = useCountUp(num, 2200, animate);
  return (
    <div className="text-center px-4 py-10 border border-primary/20 hover:border-primary transition-colors duration-300">
      <div className="text-4xl mb-4">{icon}</div>
      <p className="counter-num text-primary">
        {count.toFixed(2)}<span className="text-2xl">{suffix}</span>
      </p>
      <p className="font-body text-xs tracking-widest uppercase text-gray-500 mt-3">{label}</p>
    </div>
  );
}

export default function Sustainability() {
  const [visible, setVisible] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.3 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="sustainability" className="py-24 bg-dark text-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-20">
          <div>
            <span className="text-primary-light text-xs tracking-[0.25em] uppercase font-body mb-3 block">
              Our Commitment
            </span>
            <h2 className="font-serif text-4xl md:text-5xl font-light text-white leading-snug">
              Building a Better<br />
              <em className="italic text-primary-light">Tomorrow</em>
            </h2>
          </div>
          <p className="font-body text-sm text-white/60 leading-loose">
            Responsible development means caring for the land we build on and the
            community we build for. Our sustainability initiatives span tree planting,
            water conservation, and responsible waste management across every project.
          </p>
        </div>

        {/* Stats */}
        <div ref={ref} className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          {stats.map((s) => (
            <StatCard key={s.label} {...s} animate={visible} />
          ))}
        </div>

        {/* Image strip */}
        <div className="grid grid-cols-3 gap-4 mt-16">
          {[
            'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?w=600&q=70',
            'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=600&q=70',
            'https://images.unsplash.com/photo-1504701954957-2010ec3bcec1?w=600&q=70',
          ].map((src, i) => (
            <img key={i} src={src} alt="Sustainability" className="w-full h-48 object-cover opacity-70 hover:opacity-100 transition-opacity duration-300" />
          ))}
        </div>
      </div>
    </section>
  );
}
