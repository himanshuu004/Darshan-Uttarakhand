import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'

function Navbar() {
  const location = useLocation()
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const isActive = (path) => location.pathname === path

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen)
  }

  return (
    <nav className="bg-white shadow-md border-b border-gray-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo and site name on the left */}
          <Link to="/" className="flex items-center space-x-2 sm:space-x-3 hover:opacity-80 transition-opacity">
            <img 
              src="/logo/image.png" 
              alt="Uttarakhand Darshan Logo" 
              className="h-8 w-auto sm:h-10"
            />
            <span className="text-lg sm:text-xl font-bold text-gray-800">Uttarakhand Darshan</span>
          </Link>

          {/* Desktop Navigation links */}
          <div className="hidden md:flex items-center space-x-6">
            <Link
              to="/"
              className={`text-sm font-medium transition-colors ${
                isActive('/')
                  ? 'text-gray-900 underline underline-offset-4'
                  : 'text-gray-600 hover:text-gray-900 hover:underline hover:underline-offset-4'
              }`}
            >
              Home
            </Link>
            <Link
              to="/panch-kedar"
              className={`text-sm font-medium transition-colors ${
                isActive('/panch-kedar')
                  ? 'text-gray-900 underline underline-offset-4'
                  : 'text-gray-600 hover:text-gray-900 hover:underline hover:underline-offset-4'
              }`}
            >
              Panch Kedar
            </Link>
            <Link
              to="/panch-badri"
              className={`text-sm font-medium transition-colors ${
                isActive('/panch-badri')
                  ? 'text-gray-900 underline underline-offset-4'
                  : 'text-gray-600 hover:text-gray-900 hover:underline hover:underline-offset-4'
              }`}
            >
              Panch Badri
            </Link>
          </div>

          {/* Mobile menu button */}
          <button
            onClick={toggleMenu}
            className="md:hidden p-2 rounded-md text-gray-600 hover:text-gray-900 hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-gray-500"
            aria-label="Toggle menu"
          >
            {isMenuOpen ? (
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            )}
          </button>
        </div>

        {/* Mobile menu */}
        {isMenuOpen && (
          <div className="md:hidden border-t border-gray-200">
            <div className="px-2 pt-2 pb-3 space-y-1">
              <Link
                to="/"
                onClick={() => setIsMenuOpen(false)}
                className={`block px-3 py-2 rounded-md text-base font-medium transition-colors ${
                  isActive('/')
                    ? 'bg-gray-100 text-gray-900'
                    : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                }`}
              >
                Home
              </Link>
              <Link
                to="/panch-kedar"
                onClick={() => setIsMenuOpen(false)}
                className={`block px-3 py-2 rounded-md text-base font-medium transition-colors ${
                  isActive('/panch-kedar')
                    ? 'bg-gray-100 text-gray-900'
                    : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                }`}
              >
                Panch Kedar
              </Link>
              <Link
                to="/panch-badri"
                onClick={() => setIsMenuOpen(false)}
                className={`block px-3 py-2 rounded-md text-base font-medium transition-colors ${
                  isActive('/panch-badri')
                    ? 'bg-gray-100 text-gray-900'
                    : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                }`}
              >
                Panch Badri
              </Link>
            </div>
          </div>
        )}
      </div>
    </nav>
  )
}

export default Navbar