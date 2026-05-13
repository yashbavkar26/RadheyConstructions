export default function Hospitality() {
  return (
    <section id="hospitality" className="py-24 bg-[#F8F6F2]">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Content */}
          <div>
            <span className="section-label">Hospitality</span>
            <h2 className="section-title mb-6">
              Your Home Works for<br />
              <em className="italic text-primary">You, Always</em>
            </h2>
            <p className="font-body text-sm text-gray-600 leading-loose mb-5">
              When you're not in Goa, your Radhey Constructions property shouldn't sit idle. Our
              hospitality division manages premium short-term rentals, ensuring your
              home generates returns while being maintained to the highest standards.
            </p>
            <p className="font-body text-sm text-gray-600 leading-loose mb-8">
              Our Property Care team handles everything — from housekeeping and
              maintenance to guest management and accounting — so you enjoy
              passive income without the hassle.
            </p>
            <div className="grid grid-cols-2 gap-6 border-t border-gray-200 pt-8 mb-10">
              {[
                { num: '85%', label: 'Average Occupancy' },
                { num: '24/7', label: 'Property Support' },
                { num: '500+', label: 'Rental Guests' },
                { num: '5★', label: 'Guest Rating' },
              ].map((s) => (
                <div key={s.label}>
                  <p className="font-serif text-3xl text-primary font-light">{s.num}</p>
                  <p className="font-body text-[10px] text-gray-500 tracking-widest uppercase mt-1">{s.label}</p>
                </div>
              ))}
            </div>
            <a href="#contact" className="btn-primary font-body">
              Learn About Rentals
            </a>
          </div>

          {/* Images */}
          <div className="relative">
            <img
              src="https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=800&q=80"
              alt="Luxury villa pool"
              className="w-full h-[500px] object-cover"
            />
            <div className="absolute -bottom-6 -left-6 bg-white p-6 shadow-xl max-w-[200px]">
              <p className="font-serif text-primary text-3xl font-light">₹2L+</p>
              <p className="font-body text-[10px] text-gray-500 tracking-widest uppercase mt-1">
                Monthly Rental Income
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
