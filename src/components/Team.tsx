import { Mail, Phone } from 'lucide-react';

export default function Team() {
  const team = [
    {
      name: 'Adv. Rajesh Kumar',
      position: 'Managing Partner',
      specialization: 'Corporate & Commercial Law',
      image: 'https://images.pexels.com/photos/3760607/pexels-photo-3760607.jpeg?auto=compress&cs=tinysrgb&w=400',
      email: 'rajesh@dharmalawassociates.com',
      phone: '+91 123 456 7890',
    },
    {
      name: 'Adv. Priya Sharma',
      position: 'Senior Partner',
      specialization: 'Family & Matrimonial Law',
      image: 'https://images.pexels.com/photos/3756679/pexels-photo-3756679.jpeg?auto=compress&cs=tinysrgb&w=400',
      email: 'priya@dharmalawassociates.com',
      phone: '+91 123 456 7891',
    },
    {
      name: 'Adv. Arjun Verma',
      position: 'Senior Partner',
      specialization: 'Criminal Defense',
      image: 'https://images.pexels.com/photos/3785079/pexels-photo-3785079.jpeg?auto=compress&cs=tinysrgb&w=400',
      email: 'arjun@dharmalawassociates.com',
      phone: '+91 123 456 7892',
    },
    {
      name: 'Adv. Meera Patel',
      position: 'Partner',
      specialization: 'Real Estate Law',
      image: 'https://images.pexels.com/photos/3756681/pexels-photo-3756681.jpeg?auto=compress&cs=tinysrgb&w=400',
      email: 'meera@dharmalawassociates.com',
      phone: '+91 123 456 7893',
    },
    {
      name: 'Adv. Vikram Singh',
      position: 'Partner',
      specialization: 'Tax & Corporate Law',
      image: 'https://images.pexels.com/photos/3777566/pexels-photo-3777566.jpeg?auto=compress&cs=tinysrgb&w=400',
      email: 'vikram@dharmalawassociates.com',
      phone: '+91 123 456 7894',
    },
    {
      name: 'Adv. Ananya Reddy',
      position: 'Partner',
      specialization: 'Intellectual Property',
      image: 'https://images.pexels.com/photos/3769021/pexels-photo-3769021.jpeg?auto=compress&cs=tinysrgb&w=400',
      email: 'ananya@dharmalawassociates.com',
      phone: '+91 123 456 7895',
    },
    {
      name: 'Adv. Rahul Kapoor',
      position: 'Associate Partner',
      specialization: 'Civil Litigation',
      image: 'https://images.pexels.com/photos/3778603/pexels-photo-3778603.jpeg?auto=compress&cs=tinysrgb&w=400',
      email: 'rahul@dharmalawassociates.com',
      phone: '+91 123 456 7896',
    },
    {
      name: 'Adv. Kavita Desai',
      position: 'Associate Partner',
      specialization: 'Labour & Employment',
      image: 'https://images.pexels.com/photos/3760263/pexels-photo-3760263.jpeg?auto=compress&cs=tinysrgb&w=400',
      email: 'kavita@dharmalawassociates.com',
      phone: '+91 123 456 7897',
    },
    {
      name: 'Adv. Sameer Joshi',
      position: 'Senior Associate',
      specialization: 'Banking & Finance',
      image: 'https://images.pexels.com/photos/3771118/pexels-photo-3771118.jpeg?auto=compress&cs=tinysrgb&w=400',
      email: 'sameer@dharmalawassociates.com',
      phone: '+91 123 456 7898',
    },
    {
      name: 'Adv. Neha Gupta',
      position: 'Senior Associate',
      specialization: 'Consumer Protection',
      image: 'https://images.pexels.com/photos/3760093/pexels-photo-3760093.jpeg?auto=compress&cs=tinysrgb&w=400',
      email: 'neha@dharmalawassociates.com',
      phone: '+91 123 456 7899',
    },
    {
      name: 'Adv. Aditya Menon',
      position: 'Senior Associate',
      specialization: 'Environmental Law',
      image: 'https://images.pexels.com/photos/3785104/pexels-photo-3785104.jpeg?auto=compress&cs=tinysrgb&w=400',
      email: 'aditya@dharmalawassociates.com',
      phone: '+91 123 456 7800',
    },
    {
      name: 'Adv. Shreya Malhotra',
      position: 'Associate',
      specialization: 'Contract Law',
      image: 'https://images.pexels.com/photos/3756616/pexels-photo-3756616.jpeg?auto=compress&cs=tinysrgb&w=400',
      email: 'shreya@dharmalawassociates.com',
      phone: '+91 123 456 7801',
    },
    {
      name: 'Adv. Karthik Rao',
      position: 'Associate',
      specialization: 'Insurance Law',
      image: 'https://images.pexels.com/photos/3766230/pexels-photo-3766230.jpeg?auto=compress&cs=tinysrgb&w=400',
      email: 'karthik@dharmalawassociates.com',
      phone: '+91 123 456 7802',
    },
    {
      name: 'Adv. Divya Nair',
      position: 'Associate',
      specialization: 'Media & Entertainment',
      image: 'https://images.pexels.com/photos/3756616/pexels-photo-3756616.jpeg?auto=compress&cs=tinysrgb&w=400',
      email: 'divya@dharmalawassociates.com',
      phone: '+91 123 456 7803',
    },
    {
      name: 'Adv. Rohan Khanna',
      position: 'Associate',
      specialization: 'Cyber Law & Data Privacy',
      image: 'https://images.pexels.com/photos/3771106/pexels-photo-3771106.jpeg?auto=compress&cs=tinysrgb&w=400',
      email: 'rohan@dharmalawassociates.com',
      phone: '+91 123 456 7804',
    },
  ];

  return (
    <section id="team" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Meet Our <span className="text-yellow-600">Expert Team</span>
          </h2>
          <div className="w-24 h-1 bg-yellow-600 mx-auto mb-6"></div>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Our distinguished team of 15 legal professionals brings diverse expertise and
            decades of combined experience to serve you with excellence.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {team.map((member, index) => (
            <div
              key={index}
              className="bg-gradient-to-br from-gray-50 to-blue-50 rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 border border-gray-100"
            >
              <div className="relative">
                <img
                  src={member.image}
                  alt={member.name}
                  className="w-full h-80 object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                <div className="absolute bottom-4 left-4 right-4">
                  <h3 className="text-xl font-bold text-white mb-1">{member.name}</h3>
                  <p className="text-yellow-400 font-medium">{member.position}</p>
                </div>
              </div>
              <div className="p-6">
                <div className="mb-4">
                  <p className="text-sm text-gray-500 mb-1">Specialization</p>
                  <p className="font-semibold text-gray-900">{member.specialization}</p>
                </div>
                <div className="space-y-2">
                  <a
                    href={`mailto:${member.email}`}
                    className="flex items-center text-sm text-gray-600 hover:text-yellow-600 transition-colors"
                  >
                    <Mail className="w-4 h-4 mr-2" />
                    {member.email}
                  </a>
                  <a
                    href={`tel:${member.phone}`}
                    className="flex items-center text-sm text-gray-600 hover:text-yellow-600 transition-colors"
                  >
                    <Phone className="w-4 h-4 mr-2" />
                    {member.phone}
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
