import React from 'react';
import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, Clock } from 'lucide-react';
import { siteConfig } from '../../data/mock';

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Logo & Description */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-blue-600 rounded-lg flex items-center justify-center">
                <svg viewBox="0 0 40 40" className="w-6 h-6 text-white" fill="currentColor">
                  <path d="M20 5 L35 15 L35 30 L20 35 L5 30 L5 15 Z" stroke="currentColor" strokeWidth="2" fill="none"/>
                  <path d="M12 18 Q20 12 28 18 Q20 24 12 18" fill="currentColor"/>
                </svg>
              </div>
              <div>
                <span className="text-lg font-bold text-blue-400">JRPV</span>
                <span className="text-lg font-bold text-white"> BRASIL</span>
              </div>
            </div>
            <p className="text-gray-400 text-sm">
              Proteção veicular acessível e de qualidade para os nordestinos. Mais de 6 anos de experiência.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold mb-4">Links Rápidos</h4>
            <ul className="space-y-2">
              <li><Link to="/sobre" className="text-gray-400 hover:text-white text-sm transition-colors">Sobre</Link></li>
              <li><Link to="/servicos" className="text-gray-400 hover:text-white text-sm transition-colors">Serviços</Link></li>
              <li><Link to="/contatos" className="text-gray-400 hover:text-white text-sm transition-colors">Contatos</Link></li>
              <li><Link to="/regulamento" className="text-gray-400 hover:text-white text-sm transition-colors">Regulamento</Link></li>
              <li><Link to="/consulta-boletos" className="text-gray-400 hover:text-white text-sm transition-colors">Consulta de Boletos</Link></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-semibold mb-4">Contato</h4>
            <ul className="space-y-3">
              <li className="flex items-center gap-2 text-gray-400 text-sm">
                <Phone className="w-4 h-4 text-blue-400" />
                {siteConfig.phone}
              </li>
              <li className="flex items-center gap-2 text-gray-400 text-sm">
                <Mail className="w-4 h-4 text-blue-400" />
                {siteConfig.email}
              </li>
              <li className="flex items-start gap-2 text-gray-400 text-sm">
                <MapPin className="w-4 h-4 text-blue-400 mt-0.5" />
                {siteConfig.address.street}, {siteConfig.address.city} - {siteConfig.address.state}
              </li>
              <li className="flex items-center gap-2 text-gray-400 text-sm">
                <Clock className="w-4 h-4 text-blue-400" />
                {siteConfig.workingHours}
              </li>
            </ul>
          </div>

          {/* CTA */}
          <div>
            <h4 className="font-semibold mb-4">Faça sua Cotação</h4>
            <p className="text-gray-400 text-sm mb-4">
              Entre em contato e descubra a melhor proteção para seu veículo.
            </p>
            <a
              href={`https://wa.me/${siteConfig.whatsapp}?text=Olá! Gostaria de fazer uma cotação.`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 bg-green-600 text-white rounded-lg text-sm font-medium hover:bg-green-700 transition-colors"
            >
              <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
              </svg>
              WhatsApp
            </a>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 text-center">
          <p className="text-gray-500 text-sm">
            © {new Date().getFullYear()} JRPV BRASIL - Proteção Patrimonial. Todos os direitos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
