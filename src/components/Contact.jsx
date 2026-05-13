import { useState } from 'react';
import { MapPin, Phone, Mail, CheckCircle } from 'lucide-react';

const projects = [
  'All Projects',
  'Sanquelim Radhey Vrindavan',
  'Dabolim (Near MES Signal)',
  'Apartments',
  'Villas',
  'Penthouses',
];

export default function Contact() {
  const [form, setForm] = useState({
    name: '', email: '', phone: '', project: '', message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section id="contact" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Left */}
          <div>
            <span className="section-label">Get in Touch</span>
            <h2 className="section-title mb-6">
              Find Your Home<br />
              <em className="italic text-primary">in Goa</em>
            </h2>
            <p className="font-body text-sm text-gray-600 leading-loose mb-10">
              Whether you're looking for a holiday retreat, a permanent residence, or
              an investment property — our team is here to help you find the perfect
              Radhey Constructions home.
            </p>

            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <MapPin size={18} className="text-primary mt-0.5 flex-shrink-0" />
                <div>
                  <p className="font-body text-sm font-medium text-dark">Our Office</p>
                  <p className="font-body text-xs text-gray-500 leading-relaxed mt-1">
                    Radhey Constructions Pvt. Ltd., Siolim House,<br />
                    Siolim — Chopdem Road,<br />
                    North Goa, 403517
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <Phone size={18} className="text-primary mt-0.5 flex-shrink-0" />
                <div>
                  <p className="font-body text-sm font-medium text-dark">Call Us</p>
                  <p className="font-body text-xs text-gray-500 mt-1">+91 98765 43210</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <Mail size={18} className="text-primary mt-0.5 flex-shrink-0" />
                <div>
                  <p className="font-body text-sm font-medium text-dark">Email</p>
                  <p className="font-body text-xs text-gray-500 mt-1">hello@radheyconstructions.com</p>
                </div>
              </div>
            </div>

            {/* Map placeholder */}
            <div className="mt-10 bg-gray-100 h-48 flex items-center justify-center relative overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1524661135-423995f22d0b?w=800&q=60"
                alt="Map"
                className="w-full h-full object-cover opacity-60"
              />
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="bg-primary text-white px-4 py-2 font-body text-xs tracking-widest uppercase">
                  North Goa, India
                </div>
              </div>
            </div>
          </div>

          {/* Right: Form */}
          <div className="bg-[#F8F6F2] p-8 lg:p-10">
            {submitted ? (
              <div className="h-full flex flex-col items-center justify-center text-center py-16">
                <CheckCircle size={48} className="text-primary mb-4" />
                <h3 className="font-serif text-3xl font-light text-dark mb-3">Thank You</h3>
                <p className="font-body text-sm text-gray-500 leading-relaxed max-w-xs">
                  We've received your enquiry. One of our consultants will be in touch
                  within 24 hours.
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="mt-8 btn-outline font-body"
                >
                  Send Another
                </button>
              </div>
            ) : (
              <>
                <h3 className="font-serif text-2xl font-light text-dark mb-8">Enquire Now</h3>
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label className="font-body text-[10px] tracking-widest uppercase text-gray-500 block mb-2">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        name="name"
                        value={form.name}
                        onChange={handleChange}
                        required
                        placeholder="Your name"
                        className="w-full border border-gray-200 bg-white px-4 py-3 font-body text-sm text-dark placeholder-gray-300 focus:outline-none focus:border-primary transition-colors"
                      />
                    </div>
                    <div>
                      <label className="font-body text-[10px] tracking-widest uppercase text-gray-500 block mb-2">
                        Phone *
                      </label>
                      <input
                        type="tel"
                        name="phone"
                        value={form.phone}
                        onChange={handleChange}
                        required
                        placeholder="+91 XXXXX XXXXX"
                        className="w-full border border-gray-200 bg-white px-4 py-3 font-body text-sm text-dark placeholder-gray-300 focus:outline-none focus:border-primary transition-colors"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="font-body text-[10px] tracking-widest uppercase text-gray-500 block mb-2">
                      Email *
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={form.email}
                      onChange={handleChange}
                      required
                      placeholder="your@email.com"
                      className="w-full border border-gray-200 bg-white px-4 py-3 font-body text-sm text-dark placeholder-gray-300 focus:outline-none focus:border-primary transition-colors"
                    />
                  </div>
                  <div>
                    <label className="font-body text-[10px] tracking-widest uppercase text-gray-500 block mb-2">
                      Project Interest
                    </label>
                    <select
                      name="project"
                      value={form.project}
                      onChange={handleChange}
                      className="w-full border border-gray-200 bg-white px-4 py-3 font-body text-sm text-dark focus:outline-none focus:border-primary transition-colors appearance-none"
                    >
                      <option value="">Select a project</option>
                      {projects.map((p) => (
                        <option key={p} value={p}>{p}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="font-body text-[10px] tracking-widest uppercase text-gray-500 block mb-2">
                      Message
                    </label>
                    <textarea
                      name="message"
                      value={form.message}
                      onChange={handleChange}
                      rows={4}
                      placeholder="Tell us what you're looking for..."
                      className="w-full border border-gray-200 bg-white px-4 py-3 font-body text-sm text-dark placeholder-gray-300 focus:outline-none focus:border-primary transition-colors resize-none"
                    />
                  </div>
                  <button type="submit" className="btn-primary font-body w-full text-center">
                    Submit Enquiry
                  </button>
                  <p className="font-body text-[10px] text-gray-400 text-center leading-relaxed">
                    By submitting you agree to our Privacy Policy. We never share your information.
                  </p>
                </form>
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
