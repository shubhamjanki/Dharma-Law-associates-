import { CheckCircle, Clock, Shield, TrendingUp, Users, Headphones } from 'lucide-react';

export default function WhyChooseUs() {
  const reasons = [
    {
      icon: CheckCircle,
      title: 'Proven Track Record',
      description: '98% success rate with over 5000 cases won across diverse practice areas.',
    },
    {
      icon: Users,
      title: 'Expert Team',
      description: '15 specialized lawyers with combined experience of over 150 years in legal practice.',
    },
    {
      icon: Clock,
      title: 'Timely Service',
      description: 'We value your time and ensure prompt responses and efficient case management.',
    },
    {
      icon: Shield,
      title: 'Client Confidentiality',
      description: 'Your privacy is paramount. We maintain the highest standards of confidentiality.',
    },
    {
      icon: TrendingUp,
      title: 'Strategic Approach',
      description: 'Data-driven strategies combined with years of courtroom experience.',
    },
    {
      icon: Headphones,
      title: '24/7 Support',
      description: 'Round-the-clock availability for urgent legal matters and consultations.',
    },
  ];

  return (
    <section id="why" className="py-20 bg-gradient-to-br from-blue-900 via-blue-800 to-gray-900 relative overflow-hidden">
      <div className="absolute inset-0 bg-black/30"></div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Why Choose <span className="text-yellow-400">Dharma Law Associates</span>
          </h2>
          <div className="w-24 h-1 bg-yellow-600 mx-auto mb-6"></div>
          <p className="text-xl text-blue-100 max-w-3xl mx-auto">
            Experience the difference that dedication, expertise, and personalized attention can make in your legal journey.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {reasons.map((reason, index) => {
            const Icon = reason.icon;
            return (
              <div
                key={index}
                className="bg-white/10 backdrop-blur-sm rounded-xl p-8 border border-white/20 hover:bg-white/20 transition-all duration-300 hover:-translate-y-2"
              >
                <div className="w-16 h-16 bg-yellow-600 rounded-full flex items-center justify-center mb-4">
                  <Icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-white mb-3">{reason.title}</h3>
                <p className="text-blue-100 leading-relaxed">{reason.description}</p>
              </div>
            );
          })}
        </div>

        <div className="bg-white rounded-2xl p-8 md:p-12 shadow-2xl">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div>
              <h3 className="text-3xl font-bold text-gray-900 mb-4">
                Our Commitment to Excellence
              </h3>
              <p className="text-gray-700 mb-6 leading-relaxed">
                At Dharma Law Associates, we don't just practice law; we champion justice. Our holistic approach
                combines deep legal knowledge, strategic thinking, and genuine care for our clients' well-being.
              </p>
              <ul className="space-y-3">
                <li className="flex items-start">
                  <CheckCircle className="w-6 h-6 text-yellow-600 mr-3 flex-shrink-0 mt-0.5" />
                  <span className="text-gray-700">Personalized attention to every case</span>
                </li>
                <li className="flex items-start">
                  <CheckCircle className="w-6 h-6 text-yellow-600 mr-3 flex-shrink-0 mt-0.5" />
                  <span className="text-gray-700">Transparent communication throughout the process</span>
                </li>
                <li className="flex items-start">
                  <CheckCircle className="w-6 h-6 text-yellow-600 mr-3 flex-shrink-0 mt-0.5" />
                  <span className="text-gray-700">Cost-effective solutions without compromising quality</span>
                </li>
                <li className="flex items-start">
                  <CheckCircle className="w-6 h-6 text-yellow-600 mr-3 flex-shrink-0 mt-0.5" />
                  <span className="text-gray-700">Strong relationships with judiciary and legal community</span>
                </li>
              </ul>
            </div>
            <div>
              <img
                src="https://images.pexels.com/photos/5669602/pexels-photo-5669602.jpeg?auto=compress&cs=tinysrgb&w=800"
                alt="Legal excellence"
                className="rounded-xl shadow-lg"
              />
            </div>
          </div>
        </div>

        <div className="mt-16 text-center">
          <blockquote className="text-2xl md:text-3xl font-medium text-white italic mb-4">
            "Where Dharma meets justice, truth prevails."
          </blockquote>
          <p className="text-blue-200">- Our Philosophy</p>
        </div>
      </div>
    </section>
  );
}
