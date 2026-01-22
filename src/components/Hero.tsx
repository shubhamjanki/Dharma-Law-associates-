import { Phone, Mail, Calendar } from 'lucide-react';

export default function Hero() {
  return (
    <section id="home" className="relative min-h-screen flex items-center pt-20 bg-gradient-to-br from-gray-900 via-blue-900 to-gray-900">
      <div className="absolute inset-0 bg-black/40"></div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="text-white space-y-6">
            <div className="inline-block px-4 py-2 bg-yellow-600/20 border border-yellow-600/50 rounded-full">
              <span className="text-yellow-400 font-medium">Established Since 2005</span>
            </div>

            <h1 className="text-5xl md:text-6xl font-bold leading-tight">
              Excellence in <span className="text-yellow-400">Legal Practice</span>
            </h1>

            <p className="text-xl text-gray-300 leading-relaxed">
              With over 18 years of experience, Dharma Law Associates stands as a beacon of legal excellence,
              providing comprehensive legal solutions with integrity and professionalism.
            </p>

            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20">
              <div className="flex items-center space-x-4 mb-4">
                <img
                  src="https://images.pexels.com/photos/3760607/pexels-photo-3760607.jpeg?auto=compress&cs=tinysrgb&w=400"
                  alt="Managing Partner"
                  className="w-16 h-16 rounded-full object-cover border-2 border-yellow-400"
                />
                <div>
                  <h3 className="text-xl font-bold">Adv. Rajesh Kumar</h3>
                  <p className="text-yellow-400">Managing Partner</p>
                </div>
              </div>

              <div className="space-y-3 text-sm">
                <a href="tel:+911234567890" className="flex items-center text-gray-200 hover:text-yellow-400 transition-colors">
                  <Phone className="w-4 h-4 mr-3" />
                  +91 123 456 7890
                </a>
                <a href="mailto:rajesh@dharmalawassociates.com" className="flex items-center text-gray-200 hover:text-yellow-400 transition-colors">
                  <Mail className="w-4 h-4 mr-3" />
                  rajesh@dharmalawassociates.com
                </a>
              </div>

              <button className="mt-6 w-full bg-yellow-600 hover:bg-yellow-700 text-white font-semibold py-3 px-6 rounded-lg transition-all hover:shadow-lg flex items-center justify-center space-x-2">
                <Calendar className="w-5 h-5" />
                <span>Book a Consultation</span>
              </button>
            </div>
          </div>

          <div className="hidden md:block">
            <img
              src="https://images.pexels.com/photos/3760607/pexels-photo-3760607.jpeg?auto=compress&cs=tinysrgb&w=800"
              alt="Managing Partner - Adv. Rajesh Kumar"
              className="rounded-2xl shadow-2xl border-4 border-yellow-600/30"
            />
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-16">
          <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6 border border-white/20 text-center">
            <div className="text-4xl font-bold text-yellow-400 mb-2">18+</div>
            <div className="text-gray-300">Years of Excellence</div>
          </div>
          <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6 border border-white/20 text-center">
            <div className="text-4xl font-bold text-yellow-400 mb-2">15</div>
            <div className="text-gray-300">Expert Lawyers</div>
          </div>
          <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6 border border-white/20 text-center">
            <div className="text-4xl font-bold text-yellow-400 mb-2">5000+</div>
            <div className="text-gray-300">Cases Won</div>
          </div>
          <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6 border border-white/20 text-center">
            <div className="text-4xl font-bold text-yellow-400 mb-2">98%</div>
            <div className="text-gray-300">Success Rate</div>
          </div>
        </div>
      </div>
    </section>
  );
}
