import React from "react";
import { assets } from "../assets/assets";
import { FaPhone, FaEnvelope, FaMapMarkerAlt } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-white border-t border-gray-200 pt-16 pb-8 text-gray-700">
      <div className="md:mx-10 mx-6">
        {/* Contenedor principal corregido: flex para evitar desalineación */}
        <div className="flex flex-col md:flex-row justify-between items-start gap-14 text-sm">

          {/* Columna 1 */}
          <div className="flex-1 flex flex-col gap-4">
            <img 
              src={assets.logo} 
              alt="Logo Centro Médico" 
              className="h-16 w-auto self-start" // Tamaño fijo & no empuja la columna
            />
            <p className="text-gray-600 leading-relaxed">
              El Centro Médico Dr. Guzmán de Jesús ha ofrecido los mejores servicios médicos con tecnología avanzada y profesionalismo. 
              Con más de 15 años de experiencia, somos la opción de confianza con servicio 24 horas para su tranquilidad y bienestar continuo.
            </p>
          </div>

          {/* Columna 2 */}
          <div className="flex-1 flex flex-col gap-4">
            <p className="font-semibold text-gray-900 text-base">Centro Médico</p>
            <ul className="space-y-2 text-gray-600">
              <li className="hover:text-primary cursor-pointer">Inicio</li>
              <li className="hover:text-primary cursor-pointer">Doctores</li>
              <li className="hover:text-primary cursor-pointer">Sobre Nosotros</li>
              <li className="hover:text-primary cursor-pointer">Contáctanos</li>
            </ul>
          </div>

          {/* Columna 3 con iconos */}
          <div className="flex-1 flex flex-col gap-4">
            <p className="font-semibold text-gray-900 text-base">Acércate a nosotros</p>
            <ul className="space-y-3 text-gray-600">
              <li className="flex items-center gap-3">
                <FaPhone className="text-primary text-lg" />
                +1 (809)-559-2567
              </li>
              <li className="flex items-center gap-3">
                <FaEnvelope className="text-primary text-lg" />
                cmdrguzman@hotmail.com
              </li>
              <li className="flex items-center gap-3">
                <FaMapMarkerAlt className="text-primary text-lg" />
                Villa Altagracia, República Dominicana
              </li>
            </ul>
          </div>

        </div>

        {/* Línea inferior */}
        <div className="mt-14">
          <hr className="border-gray-300" />
          <p className="text-center text-gray-500 py-5 text-sm">
            © 2025 Centro Médico Dr. Guzmán de Jesús. Todos los derechos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
