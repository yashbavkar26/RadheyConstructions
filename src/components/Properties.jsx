import { ArrowRight } from 'lucide-react';

const properties = [
  {
    type: '1 BHK Flat',
    location: 'Sanquelim Radhey Vrindavan',
    size: '76 sqmt',
    desc: 'Fully spacious flat with lift, power backup, dedicated parking and children play area.',
    image: 'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800&q=80',
    tag: '₹37 Lakhs',
  },
  {
    type: '2 BHK Flat (Terrace)',
    location: 'Sanquelim Radhey Vrindavan',
    size: '114 sqmt',
    desc: 'Spacious flat with open terrace, lift, power backup, dedicated parking and play area.',
    image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800&q=80',
    tag: '₹53 Lakhs',
  },
  {
    type: '3 BHK Penthouse',
    location: 'Sanquelim Radhey Vrindavan',
    size: '151.5 sqmt',
    desc: 'Spacious penthouse with lift, power backup, dedicated parking and children play area.',
    image: 'https://images.unsplash.com/photo-1567496898669-ee935f5f647a?w=800&q=80',
    tag: '₹72 Lakhs',
  },
  {
    type: '3 BHK Penthouse',
    location: 'Sanquelim Radhey Vrindavan',
    size: '168 sqmt',
    desc: 'Large penthouse with premium amenities, surrounded by colleges and shopping complexes.',
    image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&q=80',
    tag: '₹80 Lakhs (All Incl)',
  },
  {
    type: '2 BHK Flat',
    location: 'Dabolim (Near MES Signal)',
    size: '110 sqmt',
    desc: 'Well-located flat near Dabolim airport with lift, power backup and dedicated parking.',
    image: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=800&q=80',
    tag: '₹71.5 Lakhs',
  },
  {
    type: '2 BHK Flat',
    location: 'Dabolim (Near MES Signal)',
    size: '120 sqmt',
    desc: 'Spacious residence at MES signal, Dabolim. Ideal for investment near the airport.',
    image: 'https://images.unsplash.com/photo-1560448204-603b3fc33ddc?w=800&q=80',
    tag: '₹78 Lakhs',
  },
  {
    type: '4 BHK Penthouse',
    location: 'Dabolim (Near MES Signal)',
    size: '215 sqmt',
    desc: 'Luxurious penthouse near Dabolim airport. Fully spacious with lift and power backup.',
    image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&q=80',
    tag: '₹1.45 Cr',
  },
];

export default function Properties() {
  return (
    <section id="homes" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-16">
          <div>
            <span className="section-label">Our Projects</span>
            <h2 className="section-title">
              Current Offerings in<br />
              <em className="italic text-primary">Sanquelim & Dabolim</em>
            </h2>
          </div>
          <p className="text-sm font-body text-gray-500 leading-relaxed max-w-sm">
            Discover our range of spacious flats and penthouses, meticulously designed 
            to provide comfort and excellent investment opportunities in Goa.
          </p>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {properties.map((prop, idx) => (
            <div
              key={`${prop.type}-${idx}`}
              className="card-wrap group relative overflow-hidden cursor-pointer shadow-sm border border-gray-100"
            >
              {/* Image */}
              <div className="overflow-hidden h-[380px]">
                <img
                  src={prop.image}
                  alt={prop.type}
                  className="card-img w-full h-full object-cover"
                />
              </div>

              {/* Tag */}
              <span className="absolute top-5 left-5 bg-primary text-white text-[9px] tracking-widest uppercase font-body px-3 py-1.5 z-10">
                {prop.tag}
              </span>

              {/* Content Overlay */}
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent p-6 pt-16">
                <span className="text-primary-light text-[10px] tracking-[0.25em] uppercase font-body block mb-1">
                  {prop.size} — {prop.location}
                </span>
                <h3 className="font-serif text-white text-2xl font-light mb-2">{prop.type}</h3>
                <p className="text-white/70 text-[11px] font-body leading-relaxed mb-4">
                  {prop.desc}
                </p>
                <a
                  href="#contact"
                  className="inline-flex items-center gap-2 text-white text-[10px] tracking-[0.2em] uppercase font-body font-medium border-b border-primary-light pb-0.5 hover:text-primary-light transition-colors"
                >
                  Enquire Now <ArrowRight size={12} />
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="mt-16 text-center">
          <a href="#contact" className="btn-outline font-body">
            Schedule a Site Visit
          </a>
        </div>
      </div>
    </section>
  );
}