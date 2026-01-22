import { Scale, Award, Users, Shield } from 'lucide-react';

export default function About() {
  return (
    <section id="about" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            About <span className="text-yellow-600">Dharma Law Associates</span>
          </h2>
          <div className="w-24 h-1 bg-yellow-600 mx-auto mb-6"></div>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Pioneering legal excellence since 2005, we are committed to delivering justice
            with integrity, expertise, and unwavering dedication to our clients.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
          <div>
            <img
              src="https://images.pexels.com/photos/5668882/pexels-photo-5668882.jpeg?auto=compress&cs=tinysrgb&w=800"
              alt="Law firm"
              className="rounded-2xl shadow-xl"
            />
          </div>

          <div className="space-y-6">
            <h3 className="text-3xl font-bold text-gray-900">Our Legacy of Excellence</h3>
            <p className="text-gray-700 leading-relaxed">
              Dharma Law Associates was founded with a vision to provide comprehensive legal services
              that combine traditional values with modern legal practices. Our firm has grown to become
              one of India's most trusted legal partners, serving individuals, businesses, and
              institutions across diverse practice areas.
            </p>
            <p className="text-gray-700 leading-relaxed">
              With a team of 15 highly qualified and experienced lawyers, we bring together expertise
              from various legal domains to offer holistic solutions. Our commitment to ethical practice,
              client confidentiality, and results-driven approach has earned us the trust of over 5000
              satisfied clients.
            </p>
            <p className="text-gray-700 leading-relaxed">
              We pride ourselves on our deep understanding of Indian jurisprudence, coupled with
              international best practices, ensuring our clients receive world-class legal representation.
            </p>
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl p-8 text-center hover:shadow-lg transition-shadow">
            <div className="w-16 h-16 bg-blue-900 rounded-full flex items-center justify-center mx-auto mb-4">
              <Scale className="w-8 h-8 text-yellow-400" />
            </div>
            <h4 className="text-xl font-bold text-gray-900 mb-2">Integrity</h4>
            <p className="text-gray-700">
              Upholding the highest ethical standards in every case we handle.
            </p>
          </div>

          <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl p-8 text-center hover:shadow-lg transition-shadow">
            <div className="w-16 h-16 bg-blue-900 rounded-full flex items-center justify-center mx-auto mb-4">
              <Award className="w-8 h-8 text-yellow-400" />
            </div>
            <h4 className="text-xl font-bold text-gray-900 mb-2">Excellence</h4>
            <p className="text-gray-700">
              Delivering superior legal services with meticulous attention to detail.
            </p>
          </div>

          <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl p-8 text-center hover:shadow-lg transition-shadow">
            <div className="w-16 h-16 bg-blue-900 rounded-full flex items-center justify-center mx-auto mb-4">
              <Users className="w-8 h-8 text-yellow-400" />
            </div>
            <h4 className="text-xl font-bold text-gray-900 mb-2">Client-Centric</h4>
            <p className="text-gray-700">
              Your needs and interests are at the heart of everything we do.
            </p>
          </div>

          <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl p-8 text-center hover:shadow-lg transition-shadow">
            <div className="w-16 h-16 bg-blue-900 rounded-full flex items-center justify-center mx-auto mb-4">
              <Shield className="w-8 h-8 text-yellow-400" />
            </div>
            <h4 className="text-xl font-bold text-gray-900 mb-2">Confidentiality</h4>
            <p className="text-gray-700">
              Your trust is sacred; we ensure complete privacy and discretion.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
