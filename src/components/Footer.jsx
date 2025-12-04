import {
  FaFacebook,
  FaTwitter,
  FaLinkedin,
  FaInstagram,
  FaEnvelope,
  FaPhone,
} from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="w-full bg-gradient-to-b from-slate-900 to-slate-950 text-zinc-300 pt-20 pb-8">
      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12 mb-12">
          {/* Column 1: Brand Info */}
          <div className="space-y-3">
            <h3 className="text-2xl font-heading font-bold bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 to-purple-400 mb-2">
              TechVista
            </h3>
            <p className="text-sm text-zinc-400 leading-relaxed">
              Premium online learning platform designed for modern learners.
              Transform your skills with cutting-edge courses and expert
              mentorship.
            </p>
          </div>

          {/* Column 2: Quick Links */}
          <div className="space-y-3">
            <h4 className="text-lg font-heading font-semibold text-white mb-4">
              Quick Links
            </h4>
            <ul className="space-y-2">
              <li>
                <a
                  href="#home"
                  className="text-zinc-400 hover:text-cyan-400 transition-colors duration-300"
                >
                  Home
                </a>
              </li>
              <li>
                <a
                  href="#services"
                  className="text-zinc-400 hover:text-cyan-400 transition-colors duration-300"
                >
                  Services
                </a>
              </li>
              <li>
                <a
                  href="#contact"
                  className="text-zinc-400 hover:text-cyan-400 transition-colors duration-300"
                >
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Column 3: Services */}
          <div className="space-y-3">
            <h4 className="text-lg font-heading font-semibold text-white mb-4">
              Services
            </h4>
            <ul className="space-y-2">
              <li>
                <a
                  href="#"
                  className="text-zinc-400 hover:text-purple-400 transition-colors duration-300"
                >
                  Online Courses
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-zinc-400 hover:text-purple-400 transition-colors duration-300"
                >
                  Live Mentoring
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-zinc-400 hover:text-purple-400 transition-colors duration-300"
                >
                  Certifications
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-zinc-400 hover:text-purple-400 transition-colors duration-300"
                >
                  Community Support
                </a>
              </li>
            </ul>
          </div>

          {/* Column 4: Contact Info */}
          <div className="space-y-3">
            <h4 className="text-lg font-heading font-semibold text-white mb-4">
              Get in Touch
            </h4>
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <FaEnvelope className="text-cyan-400 w-5 h-5" />
                <a
                  href="mailto:hello@techvista.com"
                  className="text-zinc-400 hover:text-cyan-400 transition-colors duration-300 text-sm"
                >
                  hello@techvista.com
                </a>
              </div>
              <div className="flex items-center gap-3">
                <FaPhone className="text-purple-400 w-5 h-5 transform -scale-x-100" />
                <a
                  href="tel:+1234567890"
                  className="text-zinc-400 hover:text-purple-400 transition-colors duration-300 text-sm"
                >
                  +1 (234) 567-890
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="h-px bg-gradient-to-r from-transparent via-purple-500/20 to-transparent mb-8"></div>

        {/* Bottom Bar */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          {/* Copyright */}
          <p className="text-sm text-zinc-500 text-center md:text-left">
            © 2025 TechVista. All rights reserved. | Privacy Policy | Terms of
            Service
          </p>

          {/* Social Icons */}
          <div className="flex items-center gap-4">
            <a
              href="#"
              className="text-zinc-400 hover:text-cyan-400 transition-all duration-300 transform hover:scale-110"
              aria-label="Facebook"
            >
              <FaFacebook className="w-5 h-5" />
            </a>
            <a
              href="#"
              className="text-zinc-400 hover:text-blue-400 transition-all duration-300 transform hover:scale-110"
              aria-label="Twitter"
            >
              <FaTwitter className="w-5 h-5" />
            </a>
            <a
              href="#"
              className="text-zinc-400 hover:text-indigo-400 transition-all duration-300 transform hover:scale-110"
              aria-label="LinkedIn"
            >
              <FaLinkedin className="w-5 h-5" />
            </a>
            <a
              href="#"
              className="text-zinc-400 hover:text-pink-400 transition-all duration-300 transform hover:scale-110"
              aria-label="Instagram"
            >
              <FaInstagram className="w-5 h-5" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
