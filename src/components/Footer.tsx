import Link from "next/link";
import Image from "next/image";
import {
  Mail,
  Phone,
  MapPin,
  Facebook,
  Twitter,
  Instagram,
  Linkedin,
} from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-ssc-purple text-white py-16">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
            {/* Logo and Description */}
            <div className="lg:col-span-2">
              <div className="flex items-center space-x-3 mb-4">
                <Image
                  src="/ssc-logo.jpg"
                  alt="SSC Logo"
                  width={60}
                  height={60}
                  className="rounded-full border-2 border-white/20"
                />
                <div>
                  <span className="text-2xl font-bold text-white">
                    Sweet Savour Connect
                  </span>
                  <p className="text-yellow-300 font-medium">
                    Raising Earthly Relevant Men
                  </p>
                </div>
              </div>
              <p className="text-gray-300 mb-6 max-w-md leading-relaxed">
                A nongovernmental organization with the mandate of raising
                earthly relevant men, building capacities and liberating lives
                into living a fulfilled life.
              </p>
              <div className="flex space-x-4">
                <a
                  href="#"
                  className="text-gray-300 hover:text-yellow-300 transition-colors p-2 bg-white/10 rounded-full hover:bg-white/20"
                >
                  <Facebook className="h-5 w-5" />
                </a>
                <a
                  href="#"
                  className="text-gray-300 hover:text-yellow-300 transition-colors p-2 bg-white/10 rounded-full hover:bg-white/20"
                >
                  <Twitter className="h-5 w-5" />
                </a>
                <a
                  href="#"
                  className="text-gray-300 hover:text-yellow-300 transition-colors p-2 bg-white/10 rounded-full hover:bg-white/20"
                >
                  <Instagram className="h-5 w-5" />
                </a>
                <a
                  href="#"
                  className="text-gray-300 hover:text-yellow-300 transition-colors p-2 bg-white/10 rounded-full hover:bg-white/20"
                >
                  <Linkedin className="h-5 w-5" />
                </a>
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h3 className="text-lg font-semibold mb-4 text-yellow-300">
                Quick Links
              </h3>
              <ul className="space-y-3">
                <li>
                  <Link
                    href="/about"
                    className="text-gray-300 hover:text-yellow-300 transition-colors"
                  >
                    About Us
                  </Link>
                </li>
                <li>
                  <Link
                    href="/events"
                    className="text-gray-300 hover:text-yellow-300 transition-colors"
                  >
                    Events
                  </Link>
                </li>
                <li>
                  <Link
                    href="/team"
                    className="text-gray-300 hover:text-yellow-300 transition-colors"
                  >
                    Our Team
                  </Link>
                </li>
                <li>
                  <Link
                    href="/quotes"
                    className="text-gray-300 hover:text-yellow-300 transition-colors"
                  >
                    Quotes
                  </Link>
                </li>
                <li>
                  <Link
                    href="/contact"
                    className="text-gray-300 hover:text-yellow-300 transition-colors"
                  >
                    Contact
                  </Link>
                </li>
              </ul>
            </div>

            {/* Contact Info */}
            <div>
              <h3 className="text-lg font-semibold mb-4 text-yellow-300">
                Contact Info
              </h3>
              <ul className="space-y-3">
                <li className="flex items-center text-gray-300">
                  <Mail className="h-4 w-4 mr-3 text-yellow-300" />
                  <div>
                    <div>info@sweetsavourconnect.org</div>
                    <div className="text-sm">
                      contact@sweetsavourconnect.org
                    </div>
                  </div>
                </li>
                <li className="flex items-center text-gray-300">
                  <Phone className="h-4 w-4 mr-3 text-yellow-300" />
                  <div>
                    <div>+234 123 456 7890</div>
                    <div className="text-sm">+234 098 765 4321</div>
                  </div>
                </li>
                <li className="flex items-start text-gray-300">
                  <MapPin className="h-4 w-4 mr-3 mt-1 text-yellow-300" />
                  <div>
                    <div>123 Community Street</div>
                    <div className="text-sm">Lagos, Nigeria</div>
                  </div>
                </li>
              </ul>
            </div>
          </div>

          <div className="border-t border-white/20 pt-8">
            <div className="flex flex-col md:flex-row justify-between items-center">
              <p className="text-gray-300 text-sm">
                © {new Date().getFullYear()} Sweet Savour Connect. All rights
                reserved.
              </p>
              <div className="flex space-x-6 mt-4 md:mt-0">
                <Link
                  href="/privacy"
                  className="text-gray-300 hover:text-yellow-300 text-sm transition-colors"
                >
                  Privacy Policy
                </Link>
                <Link
                  href="/terms"
                  className="text-gray-300 hover:text-yellow-300 text-sm transition-colors"
                >
                  Terms of Service
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
