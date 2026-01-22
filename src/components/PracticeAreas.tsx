import { Briefcase, Home, FileText, Users, Building, Gavel, Heart, Globe } from 'lucide-react';

export default function PracticeAreas() {
  const practices = [
    {
      icon: Briefcase,
      title: 'Corporate Law',
      description: 'Comprehensive corporate legal services including mergers, acquisitions, compliance, and corporate governance.',
    },
    {
      icon: Home,
      title: 'Real Estate Law',
      description: 'Property transactions, title verification, real estate disputes, and documentation services.',
    },
    {
      icon: FileText,
      title: 'Civil Litigation',
      description: 'Expert representation in civil disputes, property matters, and contract enforcement.',
    },
    {
      icon: Users,
      title: 'Family Law',
      description: 'Sensitive handling of divorce, custody, maintenance, and matrimonial disputes.',
    },
    {
      icon: Building,
      title: 'Criminal Defense',
      description: 'Strong defense representation in criminal cases with strategic legal planning.',
    },
    {
      icon: Gavel,
      title: 'Tax Law',
      description: 'Tax planning, compliance, dispute resolution, and representation before tax authorities.',
    },
    {
      icon: Heart,
      title: 'Labour & Employment',
      description: 'Employment contracts, labour disputes, workplace compliance, and employee rights.',
    },
    {
      icon: Globe,
      title: 'Intellectual Property',
      description: 'Protection of patents, trademarks, copyrights, and IP litigation services.',
    },
  ];

  return (
    <section id="practice" className="py-20 bg-gradient-to-br from-gray-50 to-blue-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Our <span className="text-yellow-600">Practice Areas</span>
          </h2>
          <div className="w-24 h-1 bg-yellow-600 mx-auto mb-6"></div>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Comprehensive legal expertise across multiple domains to serve all your legal needs
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {practices.map((practice, index) => {
            const Icon = practice.icon;
            return (
              <div
                key={index}
                className="bg-white rounded-xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 border border-gray-100"
              >
                <div className="w-14 h-14 bg-gradient-to-br from-blue-900 to-blue-700 rounded-lg flex items-center justify-center mb-4">
                  <Icon className="w-7 h-7 text-yellow-400" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{practice.title}</h3>
                <p className="text-gray-600 leading-relaxed">{practice.description}</p>
              </div>
            );
          })}
        </div>

        <div className="mt-16 bg-gradient-to-r from-blue-900 to-blue-800 rounded-2xl p-8 md:p-12 text-center shadow-xl">
          <h3 className="text-3xl font-bold text-white mb-4">Need Legal Assistance?</h3>
          <p className="text-blue-100 text-lg mb-8 max-w-2xl mx-auto">
            Our experienced team is ready to provide you with expert legal guidance tailored to your specific needs.
          </p>
          <button className="bg-yellow-600 hover:bg-yellow-700 text-white font-semibold py-4 px-8 rounded-lg transition-all hover:shadow-lg">
            Schedule a Free Consultation
          </button>
        </div>
      </div>
    </section>
  );
}
