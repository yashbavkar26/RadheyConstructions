import { ShieldCheck, FileText, Wrench, Smile } from 'lucide-react';

const promises = [
  {
    icon: FileText,
    title: 'Transparent Transactions',
    desc: 'No hidden costs, no surprises. Every step of the purchase process is clearly communicated and documented.',
  },
  {
    icon: ShieldCheck,
    title: 'Title Guarantee',
    desc: 'Each property comes with thorough legal diligence and a clear, encumbrance-free title for complete peace of mind.',
  },
  {
    icon: Wrench,
    title: '7-Year Warranty',
    desc: 'We stand behind the quality of our construction with an industry-leading seven-year structural warranty.',
  },
  {
    icon: Smile,
    title: 'Hassle-Free Process',
    desc: 'From site visit to handover, our dedicated team guides you through every stage with care and expertise.',
  },
];

export default function Promise() {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="section-label text-center justify-center flex">Our Promise</span>
          <h2 className="section-title">
            Why Families Choose <em className="italic text-primary">Radhey Constructions</em>
          </h2>
        </div>

        {/* Promise Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {promises.map((p) => (
            <div
              key={p.title}
              className="group p-8 border border-gray-100 hover:border-primary hover:shadow-lg transition-all duration-300"
            >
              <div className="w-12 h-12 bg-primary/10 flex items-center justify-center mb-6 group-hover:bg-primary transition-colors duration-300">
                <p.icon size={22} className="text-primary group-hover:text-white transition-colors duration-300" />
              </div>
              <h3 className="font-serif text-xl font-medium text-dark mb-3">{p.title}</h3>
              <p className="font-body text-xs text-gray-500 leading-loose">{p.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
