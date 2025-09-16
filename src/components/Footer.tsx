import React from 'react';
import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, Facebook, Instagram, MessageCircle } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="space-y-4">
            <div className="flex items-center">
              <div className="w-10 h-10 bg-gradient-to-br from-green-500 to-green-600 rounded-lg flex items-center justify-center mr-3">
                <span className="text-white font-playfair font-bold text-lg">S</span>
              </div>
              <div>
                <h3 className="text-lg font-montserrat font-bold">Sense of Siam</h3>
                <p className="text-xs text-green-400 font-open-sans">Premium Wellness</p>
              </div>
            </div>
            <p className="text-gray-300 font-open-sans text-sm leading-relaxed">
              Transform your wellness journey with premium Herbalife nutrition and personalized support for a healthier, more vibrant you.
            </p>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h3 className="text-lg font-montserrat font-semibold text-green-400">Quick Links</h3>
            <ul className="space-y-2">
              <li><Link to="/about" className="text-gray-300 hover:text-green-400 transition-colors font-open-sans text-sm">About Us</Link></li>
              <li><Link to="/products" className="text-gray-300 hover:text-green-400 transition-colors font-open-sans text-sm">Products</Link></li>
              <li><Link to="/business-opportunity" className="text-gray-300 hover:text-green-400 transition-colors font-open-sans text-sm">Business Opportunity</Link></li>
              <li><Link to="/contact" className="text-gray-300 hover:text-green-400 transition-colors font-open-sans text-sm">Contact Us</Link></li>
            </ul>
          </div>

          {/* Products */}
          <div className="space-y-4">
            <h3 className="text-lg font-montserrat font-semibold text-green-400">Products</h3>
            <ul className="space-y-2">
              <li><Link to="/hero-collection" className="text-gray-300 hover:text-green-400 transition-colors font-open-sans text-sm">Hero Collection</Link></li>
              <li><Link to="/skincare" className="text-gray-300 hover:text-green-400 transition-colors font-open-sans text-sm">Skincare</Link></li>
              <li><Link to="/spa-body-care" className="text-gray-300 hover:text-green-400 transition-colors font-open-sans text-sm">Spa & Body Care</Link></li>
              <li><Link to="/general-inquiry" className="text-gray-300 hover:text-green-400 transition-colors font-open-sans text-sm">Product Support</Link></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className="space-y-4">
            <h3 className="text-lg font-montserrat font-semibold text-green-400">Get in Touch</h3>
            <div className="space-y-3">
              <div className="flex items-center">
                <Phone className="h-4 w-4 text-green-400 mr-3" />
                <span className="text-gray-300 font-open-sans text-sm">+66 2-XXX-XXXX</span>
              </div>
              <div className="flex items-center">
                <Mail className="h-4 w-4 text-green-400 mr-3" />
                <span className="text-gray-300 font-open-sans text-sm">info@senseofsiam.com</span>
              </div>
              <div className="flex items-center">
                <MapPin className="h-4 w-4 text-green-400 mr-3" />
                <span className="text-gray-300 font-open-sans text-sm">Bangkok, Thailand</span>
              </div>
            </div>
            
            {/* Social Media */}
            <div className="flex space-x-4 pt-2">
              <a href="#" className="text-gray-300 hover:text-green-400 transition-colors">
                <Facebook className="h-5 w-5" />
              </a>
              <a href="#" className="text-gray-300 hover:text-green-400 transition-colors">
                <Instagram className="h-5 w-5" />
              </a>
              <a href="#" className="text-gray-300 hover:text-green-400 transition-colors">
                <MessageCircle className="h-5 w-5" />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-gray-800">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-400 font-open-sans text-sm">
              © 2024 Sense of Siam. All rights reserved.
            </p>
            <div className="flex space-x-6 mt-4 md:mt-0">
              <a href="#" className="text-gray-400 hover:text-green-400 font-open-sans text-sm transition-colors">
                Privacy Policy
              </a>
              <a href="#" className="text-gray-400 hover:text-green-400 font-open-sans text-sm transition-colors">
                Terms of Service
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;