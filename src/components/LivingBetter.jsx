export default function LivingBetter() {
  return (
    <section id="living" className="relative py-0 overflow-hidden">
      <div className="grid grid-cols-1 lg:grid-cols-2 min-h-[600px]">
        {/* Image */}
        <div className="relative h-72 lg:h-auto">
          <img
            src="https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?w=900&q=80"
            alt="Luxury living in Goa"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-primary/20" />
        </div>

        {/* Content */}
        <div className="bg-[#F0EDE8] flex items-center px-10 lg:px-16 py-20">
          <div>
            <span className="section-label">Elevated Living</span>
            <h2 className="section-title mb-6">
              A Life in Harmony<br />
              <em className="italic text-primary">with Nature</em>
            </h2>
            <p className="font-body text-sm text-gray-600 leading-loose mb-5">
              At Radhey Constructions, every home is designed to dissolve the boundary between indoors
              and outdoors. Generous terraces, tropical landscaping, natural ventilation
              — all crafted so that the beauty of Goa becomes an everyday experience.
            </p>
            <p className="font-body text-sm text-gray-600 leading-loose mb-10">
              Our Estate Managers ensure your property is cared for year-round, whether
              you are in residence or away, preserving both its value and its vitality.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <a href="#homes" className="btn-primary font-body text-center">
                Explore Residences
              </a>
              <a href="#contact" className="btn-outline font-body text-center">
                Speak to Us
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
