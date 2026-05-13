import { Swiper, SwiperSlide } from 'swiper/react';
import { Pagination, Autoplay } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/pagination';

const testimonials = [
  {
    quote:
      'We were searching for the perfect second home in Goa for years. Radhey Constructions was the first developer that made us feel truly heard. The quality of construction and attention to detail in our villa is outstanding.',
    name: 'Rohan & Priya Mehta',
    property: 'Villa Owner, Assagao',
    initials: 'RM',
  },
  {
    quote:
      'The transparency throughout the purchase process was refreshing. No hidden costs, clear documentation, and a team that was always available. We\'ve recommended Radhey Constructions to everyone we know.',
    name: 'Sanjeev Kulkarni',
    property: 'Apartment Owner, Siolim',
    initials: 'SK',
  },
  {
    quote:
      'Our Radhey Constructions manor has exceeded every expectation. The landscaping, the architecture, the finishes — everything speaks of care and quality. Goa feels like home now.',
    name: 'Anjali & Vikram Nair',
    property: 'Manor Owner, Calangute',
    initials: 'AN',
  },
  {
    quote:
      'What impressed me most was the after-sales service. The property care team looks after our villa brilliantly while we\'re in Mumbai. It truly is a worry-free investment.',
    name: 'Deepak Sharma',
    property: 'Villa Owner, Vagator',
    initials: 'DS',
  },
];

export default function Testimonials() {
  return (
    <section className="py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="text-center mb-16">
          <span className="section-label flex justify-center">Testimonials</span>
          <h2 className="section-title">
            Voices of Our <em className="italic text-primary">Homeowners</em>
          </h2>
        </div>

        <Swiper
          modules={[Pagination, Autoplay]}
          pagination={{ clickable: true }}
          autoplay={{ delay: 5000, disableOnInteraction: false }}
          loop
          spaceBetween={40}
          slidesPerView={1}
          breakpoints={{ 768: { slidesPerView: 2 } }}
          className="pb-12"
        >
          {testimonials.map((t) => (
            <SwiperSlide key={t.name}>
              <div className="bg-[#F8F6F2] p-8 lg:p-10 h-full flex flex-col justify-between min-h-[280px]">
                {/* Quote Mark */}
                <div className="font-serif text-7xl text-primary/20 leading-none mb-4 select-none">"</div>
                <p className="font-serif text-xl font-light text-dark leading-relaxed italic flex-1 mb-6">
                  {t.quote}
                </p>
                <div className="flex items-center gap-4 border-t border-gray-200 pt-6">
                  <div className="w-11 h-11 bg-primary flex items-center justify-center text-white font-body text-sm font-medium flex-shrink-0">
                    {t.initials}
                  </div>
                  <div>
                    <p className="font-body text-sm font-medium text-dark">{t.name}</p>
                    <p className="font-body text-[11px] text-gray-500 tracking-wide mt-0.5">{t.property}</p>
                  </div>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
}
