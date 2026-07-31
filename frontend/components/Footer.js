import { FaInstagram, FaFacebook, FaWhatsapp, FaPhone } from "react-icons/fa";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-stone-900 text-stone-300 py-12 md:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-4 gap-8 text-center md:text-left">
        
        {/* Logo & About */}
        <div>
          <h2 className="text-2xl font-bold text-white mb-3">TreatBox</h2>
          <p className="text-sm text-stone-400">
            Delicious food delivered with love. Our goal is to bring the
            freshest meals to your doorstep with the best service.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-xl font-semibold text-white mb-3">Quick Links</h3>
          <ul className="space-y-2 text-sm">
            <li>
              <Link href="/" className="relative group py-1 transition-colors duration-300 hover:text-green-500">
                Home
                <span className="absolute bottom-0 left-0 w-full h-0.5 bg-green-500 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 ease-out origin-left"></span>
              </Link>
            </li>
            <li>
              <Link href="/menu" className="relative group py-1 transition-colors duration-300 hover:text-green-500">
                Menu
                <span className="absolute bottom-0 left-0 w-full h-0.5 bg-green-500 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 ease-out origin-left"></span>
              </Link>
            </li>
            <li>
              <Link href="/about" className="relative group py-1 transition-colors duration-300 hover:text-green-500">
                About Us
                <span className="absolute bottom-0 left-0 w-full h-0.5 bg-green-500 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 ease-out origin-left"></span>
              </Link>
            </li>
            <li>
              <Link href="/contact" className="relative group py-1 transition-colors duration-300 hover:text-green-500">
                Contact
                <span className="absolute bottom-0 left-0 w-full h-0.5 bg-green-500 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 ease-out origin-left"></span>
              </Link>
            </li>
          </ul>
        </div>

        {/* Contact Info */}
        <div>
          <h3 className="text-xl font-semibold text-white mb-3">Contact Us</h3>
          <ul className="space-y-2 text-sm">
            <li className="flex items-center justify-center md:justify-start space-x-2">
              <FaPhone /> <span>+91 7303634502</span>
            </li>
            <li className="flex items-center justify-center md:justify-start space-x-2">
              <FaWhatsapp /> <span>+91 7303634502</span>
            </li>
            <li className="truncate">Email: support@treatbox.com</li>
          </ul>
        </div>

        {/* Social Media */}
        <div>
          <h3 className="text-xl font-semibold text-white mb-3">Follow Us</h3>
          <div className="flex space-x-4 justify-center md:justify-start">
            <a href="https://instagram.com/treatbox.noida" target="_blank" rel="noopener noreferrer"
               className="hover:text-green-500 transition-all duration-300 hover:scale-110">
              <FaInstagram size={24} />
            </a>
            <a href="https://facebook.com/treatbox.noida" target="_blank" rel="noopener noreferrer"
               className="hover:text-green-500 transition-all duration-300 hover:scale-110">
              <FaFacebook size={24} />
            </a>
            <a href="https://wa.me/917303634502" target="_blank" rel="noopener noreferrer"
               className="hover:text-green-500 transition-all duration-300 hover:scale-110">
              <FaWhatsapp size={24} />
            </a>
          </div>
        </div>
      </div>

      {/* Copyright */}
      <div className="border-t border-stone-700 mt-8 pt-4 text-center text-stone-400 text-sm flex flex-col sm:flex-row items-center justify-between max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 gap-2">
        <p>Copyright © {new Date().getFullYear()} TreatBox. All Rights Reserved.</p>
        <p>
          Design by{" "}
          <a
            href="https://www.growthtechnos.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-green-500 transition-colors font-medium text-stone-300 hover:underline"
          >
            GrowthTechnos
          </a>
        </p>
      </div>
    </footer>
  );
}
