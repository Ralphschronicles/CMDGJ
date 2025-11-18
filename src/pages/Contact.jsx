import React from "react";

const Contact = () => {
  const latitude = 18.672914246654337;
  const longitude = -70.17431612510009;
  const mapUrl = `https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3783.215284716283!2d${longitude}!3d${latitude}!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTjCsDQwJzIyLjUiTiA3MMKwMTAnMjcuNiJX!5e0!3m2!1ses!2sdo!4v1699999999999`;

  return (
    <section className="min-h-screen w-full bg-white py-24 px-6 md:px-20">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <p className="text-gray-500 uppercase tracking-[0.3em] mb-3 text-sm font-semibold">
            Clínica Dr. Guzmán De Jesús
          </p>
          <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-4">
            Contáctanos
          </h1>
          <div className="w-24 h-1.5 bg-gray-300 mx-auto rounded-full"></div>
          <p className="mt-6 text-gray-600 text-lg max-w-2xl mx-auto">
            Estamos aquí para brindarte la mejor atención médica. Contáctanos para cualquier consulta o emergencia.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-10 items-start mb-16">
          {/* Contact Information Cards */}
          <div className="space-y-6">
            <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100">
              <h2 className="text-3xl font-bold mb-8 text-gray-900">
                Información de Contacto
              </h2>
              
              <div className="space-y-6">
                {/* Address */}
                <div className="group flex items-start gap-4 p-4 rounded-xl hover:bg-gray-50 transition-all duration-300">
                  <div className="bg-[#14bddb] p-4 rounded-xl shadow-md group-hover:scale-110 transition-transform duration-300">
                    <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                  </div>
                  <div className="flex-1">
                    <h3 className="font-bold text-gray-900 text-lg mb-1">Dirección</h3>
                    <p className="text-gray-600 leading-relaxed">
                      Calle Nicaragua #48<br />
                      Villa Altagracia, San Cristóbal<br />
                      República Dominicana
                    </p>
                  </div>
                </div>

                {/* Phone */}
                <div className="group flex items-start gap-4 p-4 rounded-xl hover:bg-gray-50 transition-all duration-300">
                  <div className="bg-[#14bddb] p-4 rounded-xl shadow-md group-hover:scale-110 transition-transform duration-300">
                    <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                    </svg>
                  </div>
                  <div className="flex-1">
                    <h3 className="font-bold text-gray-900 text-lg mb-1">Teléfono</h3>
                    <a href="tel:8095592567" className="text-[#14bddb] hover:text-[#0fa9c4] font-semibold text-lg">
                      (809) 559-2567
                    </a>
                  </div>
                </div>

                {/* Email */}
                <div className="group flex items-start gap-4 p-4 rounded-xl hover:bg-gray-50 transition-all duration-300">
                  <div className="bg-[#14bddb] p-4 rounded-xl shadow-md group-hover:scale-110 transition-transform duration-300">
                    <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                  </div>
                  <div className="flex-1">
                    <h3 className="font-bold text-gray-900 text-lg mb-1">Email</h3>
                    <a href="mailto:cmdrguzman@hotmail.com" className="text-[#14bddb] hover:text-[#0fa9c4] font-semibold">
                      cmdrguzman@hotmail.com
                    </a>
                  </div>
                </div>

                {/* Hours */}
                <div className="group flex items-start gap-4 p-4 rounded-xl hover:bg-gray-50 transition-all duration-300">
                  <div className="bg-[#14bddb] p-4 rounded-xl shadow-md group-hover:scale-110 transition-transform duration-300">
                    <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <div className="flex-1">
                    <h3 className="font-bold text-gray-900 text-lg mb-1">Horario de Atención</h3>
                    <p className="text-gray-600 leading-relaxed">
                      <span className="font-semibold text-gray-800">Servicio regular:</span> Todos los días<br />
                      <span className="font-semibold text-gray-800">Emergencias:</span> <span className="text-red-600 font-bold">24 horas</span>
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Social Media */}
            <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100">
              <h3 className="font-bold text-gray-900 text-xl mb-6">Síguenos en Redes Sociales</h3>
              <div className="flex gap-4">
                <a 
                  href="https://instagram.com/centrodoctorguzman" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="flex-1 bg-[#14bddb] text-white p-6 rounded-xl hover:scale-105 transition-transform duration-300 shadow-md hover:shadow-lg flex items-center justify-center gap-3 group"
                >
                  <svg className="w-6 h-6 group-hover:scale-110 transition-transform" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                  </svg>
                  <span className="font-semibold">Instagram</span>
                </a>
                <a 
                  href="https://facebook.com/centro.medico.Dr.Guzman.de.jesus.s.r.l" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="flex-1 bg-[#14bddb] text-white p-6 rounded-xl hover:scale-105 transition-transform duration-300 shadow-md hover:shadow-lg flex items-center justify-center gap-3 group"
                >
                  <svg className="w-6 h-6 group-hover:scale-110 transition-transform" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                  </svg>
                  <span className="font-semibold">Facebook</span>
                </a>
              </div>
            </div>
          </div>

          {/* Map */}
          <div className="lg:sticky lg:top-24">
            <div className="bg-white rounded-2xl p-4 shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100">
              <div className="rounded-xl overflow-hidden shadow-md">
                <iframe
                  src={mapUrl}
                  width="100%"
                  height="500"
                  style={{ border: 0 }}
                  allowFullScreen=""
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Ubicación Clínica Dr. Guzmán De Jesús"
                ></iframe>
              </div>
              
              <div className="mt-6 text-center">
                <p className="text-gray-600 font-medium mb-3">
                  📍 Calle Nicaragua #48, Villa Altagracia
                </p>
                <a 
                  href={`https://www.google.com/maps?q=${latitude},${longitude}`}
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-[#14bddb] hover:text-[#0fa9c4] font-semibold group"
                >
                  Abrir en Google Maps 
                  <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Emergency CTA */}
        <div className="bg-[#14bddb] rounded-2xl p-12 shadow-xl">
          <div className="text-center text-white">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-white/20 rounded-full mb-6">
              <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
              </svg>
            </div>
            
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              ¿Necesitas Ayuda Médica Inmediata?
            </h2>
            <p className="text-xl text-blue-50 mb-8 max-w-2xl mx-auto">
              Servicio de emergencia disponible las 24 horas, todos los días del año
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a 
                href="tel:8095592567"
                className="group bg-white text-[#14bddb] px-10 py-5 rounded-xl font-bold text-lg hover:bg-gray-50 transition-all duration-300 shadow-lg hover:shadow-xl hover:scale-105 inline-flex items-center justify-center gap-3"
              >
                <svg className="w-6 h-6 group-hover:rotate-12 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
                (809) 559-2567
              </a>
              
              <div className="bg-red-600 text-white px-10 py-5 rounded-xl font-bold text-lg shadow-lg inline-flex items-center justify-center gap-3">
                <svg className="w-6 h-6 animate-pulse" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                </svg>
                Emergencias 24/7
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;