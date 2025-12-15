import { Link } from 'react-router-dom'

function Footer() {
  return (
    <footer className="bg-gray-800 text-gray-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 md:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 md:gap-12">
          {/* Brand Section */}
          <div>
            <h3 className="text-white text-lg sm:text-xl font-bold mb-3 sm:mb-4">Uttarakhand Darshan</h3>
            <p className="text-xs sm:text-sm md:text-base leading-relaxed text-gray-400">
              Discover the spiritual beauty and natural wonders of the Land of Gods.
            </p>
          </div>

          {/* Quick Links Section */}
          <div>
            <h3 className="text-white text-base sm:text-lg font-semibold mb-3 sm:mb-4">Quick Links</h3>
            <ul className="space-y-2 sm:space-y-3 text-xs sm:text-sm md:text-base">
              <li>
                <Link to="/" className="text-gray-400 hover:text-white transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/panch-kedar" className="text-gray-400 hover:text-white transition-colors">
                  Panch Kedar
                </Link>
              </li>
              <li>
                <Link to="/panch-badri" className="text-gray-400 hover:text-white transition-colors">
                  Panch Badri
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Section */}
          <div>
            <h3 className="text-white text-base sm:text-lg font-semibold mb-3 sm:mb-4">Contact</h3>
            <p className="text-xs sm:text-sm md:text-base leading-relaxed text-gray-400 mb-2">
              For more information about Uttarakhand, its culture, and pilgrimage sites.
            </p>
            <p className="text-xs sm:text-sm md:text-base text-gray-300">
              Email: <a href="mailto:himanshuu004@gmail.com" className="hover:text-white transition-colors underline">himanshuu004@gmail.com</a>
            </p>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-700 mt-8 sm:mt-12 pt-6 sm:pt-8 text-center">
          <p className="text-xs sm:text-sm md:text-base text-gray-400">
            &copy; 2024 Himanshu. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}

export default Footer