import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Phone } from 'lucide-react';
import { siteConfig } from '../../data/mock';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { path: '/sobre', label: 'Sobre' },
    { path: '/servicos', label: 'Serviços' },
    { path: '/contatos', label: 'Contatos' },
    { path: '/seja-nosso-parceiro', label: 'Seja Nosso Parceiro' },
    { path: '/regulamento', label: 'Regulamento' },
  ];

  const isActive = (path) => location.pathname === path;

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      isScrolled ? 'bg-white shadow-lg' : 'bg-white/95 backdrop-blur-sm'
    }`}>
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3">
            <div className="w-12 h-12 bg-gradient-to-br from-blue-600 to-blue-700 rounded-xl flex items-center justify-center">
              <svg viewBox="0 0 40 40" className="w-8 h-8 text-white" fill="currentColor">
                <path d="M20 5 L35 15 L35 30 L20 35 L5 30 L5 15 Z" stroke="currentColor" strokeWidth="2" fill="none"/>
                <path d="M12 18 Q20 12 28 18 Q20 24 12 18" fill="currentColor"/>
              </svg>
            </div>
            <div>
              <span className="text-xl font-bold text-blue-600">JRPV</span>
              <span className="text-xl font-bold text-blue-800"> BRASIL</span>
              <p className="text-xs text-gray-500 -mt-1">PROTEÇÃO PATRIMONIAL</p>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                  isActive(link.path)
                    ? 'text-blue-600 bg-blue-50'
                    : 'text-gray-600 hover:text-blue-600 hover:bg-gray-50'
                }`}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* CTA Buttons */}
          <div className="hidden lg:flex items-center gap-3">
            <Link
              to="/consulta-boletos"
              className="px-5 py-2.5 border-2 border-blue-600 text-blue-600 rounded-lg font-medium hover:bg-blue-50 transition-all duration-200"
            >
              Consulta de Boletos
            </Link>
            <a
              href={`https://wa.me/${siteConfig.whatsapp}?text=Olá! Gostaria de fazer uma cotação.`}
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-2.5 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition-all duration-200"
            >
              FAÇA UMA COTAÇÃO
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="lg:hidden p-2 text-gray-600 hover:bg-gray-100 rounded-lg"
          >
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="lg:hidden py-4 border-t border-gray-100">
            <nav className="flex flex-col gap-2">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  onClick={() => setIsMenuOpen(false)}
                  className={`px-4 py-3 rounded-lg text-sm font-medium transition-all duration-200 ${
                    isActive(link.path)
                      ? 'text-blue-600 bg-blue-50'
                      : 'text-gray-600 hover:text-blue-600 hover:bg-gray-50'
                  }`}
                >
                  {link.label}
                </Link>
              ))}
              <div className="flex flex-col gap-2 mt-4 pt-4 border-t border-gray-100">
                <Link
                  to="/consulta-boletos"
                  onClick={() => setIsMenuOpen(false)}
                  className="px-4 py-3 border-2 border-blue-600 text-blue-600 rounded-lg font-medium text-center"
                >
                  Consulta de Boletos
                </Link>
                <a
                  href={`https://wa.me/${siteConfig.whatsapp}?text=Olá! Gostaria de fazer uma cotação.`}
                  className="px-4 py-3 bg-blue-600 text-white rounded-lg font-medium text-center"
                >
                  FAÇA UMA COTAÇÃO
                </a>
              </div>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;
