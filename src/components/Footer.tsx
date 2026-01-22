import { Scale, Mail, Phone, MapPin, Facebook, Twitter, Linkedin, Instagram } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          <div>
            <div className="flex items-center mb-4">
              <Scale className="w-8 h-8 text-yellow-600 mr-2" />
              <h3 className="text-xl font-bold">Dharma Law Associates</h3>
            </div>
            <p className="text-gray-400 mb-4">
              Your trusted legal partner for over 18 years, delivering justice with integrity and excellence.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="w-10 h-10 bg-gray-800 hover:bg-yellow-600 rounded-full flex items-center justify-center transition-colors">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 bg-gray-800 hover:bg-yellow-600 rounded-full flex items-center justify-center transition-colors">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 bg-gray-800 hover:bg-yellow-600 rounded-full flex items-center justify-center transition-colors">
                <Linkedin className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 bg-gray-800 hover:bg-yellow-600 rounded-full flex items-center justify-center transition-colors">
                <Instagram className="w-5 h-5" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li><a href="#home" className="text-gray-400 hover:text-yellow-600 transition-colors">Home</a></li>
              <li><a href="#about" className="text-gray-400 hover:text-yellow-600 transition-colors">About Us</a></li>
              <li><a href="#team" className="text-gray-400 hover:text-yellow-600 transition-colors">Our Team</a></li>
              <li><a href="#practice" className="text-gray-400 hover:text-yellow-600 transition-colors">Practice Areas</a></li>
              <li><a href="#why" className="text-gray-400 hover:text-yellow-600 transition-colors">Why Choose Us</a></li>
              <li><a href="#contact" className="text-gray-400 hover:text-yellow-600 transition-colors">Contact</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-4">Practice Areas</h4>
            <ul className="space-y-2">
              <li><a href="#practice" className="text-gray-400 hover:text-yellow-600 transition-colors">Corporate Law</a></li>
              <li><a href="#practice" className="text-gray-400 hover:text-yellow-600 transition-colors">Real Estate Law</a></li>
              <li><a href="#practice" className="text-gray-400 hover:text-yellow-600 transition-colors">Civil Litigation</a></li>
              <li><a href="#practice" className="text-gray-400 hover:text-yellow-600 transition-colors">Family Law</a></li>
              <li><a href="#practice" className="text-gray-400 hover:text-yellow-600 transition-colors">Criminal Defense</a></li>
              <li><a href="#practice" className="text-gray-400 hover:text-yellow-600 transition-colors">Tax Law</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-4">Contact Info</h4>
            <ul className="space-y-3">
              <li className="flex items-start">
                <MapPin className="w-5 h-5 text-yellow-600 mr-2 flex-shrink-0 mt-0.5" />
                <span className="text-gray-400">Supreme Court Chambers, Connaught Place, New Delhi - 110001</span>
              </li>
              <li className="flex items-center">
                <Phone className="w-5 h-5 text-yellow-600 mr-2" />
                <a href="tel:+911234567890" className="text-gray-400 hover:text-yellow-600 transition-colors">+91 123 456 7890</a>
              </li>
              <li className="flex items-center">
                <Mail className="w-5 h-5 text-yellow-600 mr-2" />
                <a href="mailto:contact@dharmalawassociates.com" className="text-gray-400 hover:text-yellow-600 transition-colors">contact@dharmalawassociates.com</a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8">
          <div className="grid md:grid-cols-2 gap-4 text-center md:text-left">
            <p className="text-gray-400 text-sm">
              &copy; {new Date().getFullYear()} Dharma Law Associates. All rights reserved.
            </p>
            <div className="flex justify-center md:justify-end space-x-6 text-sm">
              <a href="#" className="text-gray-400 hover:text-yellow-600 transition-colors">Privacy Policy</a>
              <a href="#" className="text-gray-400 hover:text-yellow-600 transition-colors">Terms of Service</a>
              <a href="#" className="text-gray-400 hover:text-yellow-600 transition-colors">Cookie Policy</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
