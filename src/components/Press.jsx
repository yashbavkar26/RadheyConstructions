import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay } from 'swiper/modules';
import 'swiper/css';
import { ExternalLink } from 'lucide-react';

const pressItems = [
  {
    publication: 'Architectural Digest India',
    headline: 'The New Wave of Luxury Living on the Goan Coast',
    date: 'March 2025',
    category: 'Feature',
  },
  {
    publication: 'The Economic Times',
    headline: 'Why North Goa Is Becoming India\'s Most Coveted Real Estate Destination',
    date: 'January 2025',
    category: 'Interview',
  },
  {
    publication: 'Condé Nast Traveller',
    headline: 'Goa\'s Most Beautiful Private Villas You Can Now Own',
    date: 'November 2024',
    category: 'Feature',
  },
  {
    publication: 'Forbes India',
    headline: 'Sustainable Luxury: How Radhey Constructions Is Redefining Real Estate in India',
    date: 'September 2024',
    category: 'Profile',
  },
  {
    publication: 'Homegrown',
    headline: 'In Conversation With Radhey Constructions Founder Varun Nagpal',
    date: 'July 2024',
    category: 'Interview',
  },
];

export default function Press() {
  return (
    <section className="py-24 bg-[#F0EDE8]">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div>
            <span className="section-label">In the Press</span>
            <h2 className="section-title">
              As Featured <em className="italic text-primary">In</em>
            </h2>
          </div>
          <p className="font-body text-sm text-gray-500 max-w-xs leading-relaxed">
            Our work has been recognised by leading publications across design, travel and business.
          </p>
        </div>

        <Swiper
          modules={[Autoplay]}
          autoplay={{ delay: 4000, disableOnInteraction: false }}
          loop
          spaceBetween={24}
          slidesPerView={1}
          breakpoints={{
            640: { slidesPerView: 2 },
            1024: { slidesPerView: 3 },
          }}
        >
          {pressItems.map((item) => (
            <SwiperSlide key={item.headline}>
              <div className="bg-white p-8 group cursor-pointer hover:shadow-md transition-shadow duration-300 h-full">
                <span className="text-[9px] tracking-[0.3em] uppercase font-body text-primary font-medium border border-primary px-2 py-1 mb-5 inline-block">
                  {item.category}
                </span>
                <p className="font-body text-[10px] tracking-widest uppercase text-gray-400 mb-3">
                  {item.publication}
                </p>
                <h3 className="font-serif text-xl font-light text-dark leading-snug mb-5 group-hover:text-primary transition-colors duration-300">
                  {item.headline}
                </h3>
                <div className="flex items-center justify-between border-t border-gray-100 pt-4">
                  <span className="font-body text-[11px] text-gray-400">{item.date}</span>
                  <ExternalLink size={14} className="text-gray-300 group-hover:text-primary transition-colors" />
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
}
