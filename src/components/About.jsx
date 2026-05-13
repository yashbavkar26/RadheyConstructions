export default function About() {
  return (
    <section id="about" className="py-24 bg-[#F8F6F2]">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left: Images */}
          <div className="relative">
            <div className="grid grid-cols-2 gap-4">
              <img
                src="https://images.unsplash.com/photo-1507089947368-19c1da9775ae?w=600&q=80"
                alt="Radhey Constructions home interior"
                className="w-full h-64 object-cover"
              />
              <img
                src="https://images.unsplash.com/photo-1560448204-603b3fc33ddc?w=600&q=80"
                alt="Radhey Constructions villa pool"
                className="w-full h-64 object-cover mt-8"
              />
              <img
                src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=600&q=80"
                alt="Radhey Constructions architecture"
                className="w-full h-48 object-cover -mt-4"
              />
              <img
                src="https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=600&q=80"
                alt="Goa landscape"
                className="w-full h-48 object-cover mt-4"
              />
            </div>
            {/* Accent block */}
            <div className="absolute -bottom-6 -right-6 bg-primary p-6 hidden lg:block">
              <p className="font-serif text-white text-4xl font-light">10+</p>
              <p className="text-primary-light text-[10px] tracking-widest uppercase font-body mt-1">
                Years of Excellence
              </p>
            </div>
          </div>

          {/* Right: Content */}
          <div>
            <span className="section-label">About Radhey Constructions</span>
            <h2 className="section-title mb-6">
              Building Dreams,<br />
              <em className="italic text-primary">One Home at a Time</em>
            </h2>
            <p className="font-body text-sm text-gray-600 leading-loose mb-5">
              Radhey Constructions was born from a simple belief — that your home should be more than
              four walls. It should be a sanctuary that reflects your values, nurtures your
              family, and anchors you to a place of extraordinary beauty.
            </p>
            <p className="font-body text-sm text-gray-600 leading-loose mb-8">
              Founded in North Goa, we have spent over a decade crafting residences that
              marry contemporary design with the natural splendour of the Konkan coast.
              Every project is guided by our commitment to transparency, quality
              craftsmanship, and long-term relationships with our homeowners.
            </p>

            {/* Mini stats */}
            <div className="grid grid-cols-3 gap-6 border-t border-gray-200 pt-8 mb-10">
              {[
                { num: '1000+', label: 'Homes Built' },
                { num: '15+', label: 'Projects' },
                { num: '98%', label: 'Happy Clients' },
              ].map((s) => (
                <div key={s.label}>
                  <p className="font-serif text-3xl text-primary font-light">{s.num}</p>
                  <p className="font-body text-[10px] text-gray-500 tracking-widest uppercase mt-1">{s.label}</p>
                </div>
              ))}
            </div>

            <a href="#contact" className="btn-primary font-body">
              Know More About Us
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
