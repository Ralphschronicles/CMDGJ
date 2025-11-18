import React from "react";

const About = () => {
  return (
    <section className="min-h-screen w-full bg-white py-20 px-6 md:px-20 text-gray-700">
      <div className="max-w-5xl mx-auto">
        <p className="text-center text-gray-500 uppercase tracking-widest mb-2">
          Clinica Dr. Guzmán De Jesús
        </p>
        <h1 className="text-4xl font-bold text-gray-900 text-center">
          ¿Quiénes Somos?
        </h1>
        <div className="w-20 h-1 bg-gray-300 mx-auto mt-4 mb-12"></div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-2xl font-semibold mb-4 text-gray-900">
              Conoce nuestra historia
            </h2>
            <p className="leading-relaxed text-lg text-gray-800 text-justify">
              El <strong>Dr. Hugo Rafael Guzmán</strong> fue un médico
              comprometido con su comunidad y un pilar de valores familiares
              basados en respeto, empatía y servicio. Junto a su esposa, Rosanna
              Elizabeth Jiménez Corona, formó un hogar guiado por el amor y la
              integridad.
              <br /><br />
              En enero de 2008, fundó la Clínica Doctor Guzmán de Jesús en Villa
              Altagracia con el propósito de ofrecer atención médica humana,
              cercana y profesional.{" "}
              <strong>
                Su dedicación, ética y vocación continúan siendo la base del
                servicio que brindamos hoy.
              </strong>
              <br /><br />
              Aunque ya no esté físicamente con nosotros, su legado vive en cada
              consulta y en cada vida que impactamos. Trabajamos día a día para
              honrar su misión: cuidar con dignidad, respeto y excelencia.
            </p>
          </div>

          <div className="w-full h-full">
            <img
              src="src/assets/drguzman.png"
              alt="Founder"
              className="w-full max-h-[450px] object-contain rounded-2xl shadow-[0_6px_26px_rgba(0,0,0,0.35)] hover:scale-105 transition-transform duration-300 bg-white"
            />
          </div>
        </div>

        {/* MISION - VISION - VALORES */}
        <div className="mt-20 grid md:grid-cols-3 gap-10">
          <div className="bg-[#14bddb] rounded-xl p-6 shadow-sm hover:shadow-md transition">
            <h3 className="text-xl font-semibold text-white mb-3 text-center tracking-wide">
              Misión
            </h3>
            <p className="text-white/95 leading-relaxed text-justify hyphens-auto">
              Brindar atención médica humana y accesible, enfocada en la
              dignidad, el respeto y el bienestar integral de cada paciente,
              manteniendo una relación cercana con nuestra comunidad.
            </p>
          </div>

          <div className="bg-[#14bddb] rounded-xl p-6 shadow-sm hover:shadow-md transition">
            <h3 className="text-xl font-semibold text-white mb-3 text-center tracking-wide">
              Visión
            </h3>
            <p className="text-white/95 leading-relaxed text-justify hyphens-auto">
              Ser una institución referente en salud comunitaria, reconocida por
              la calidad profesional, sensibilidad humana y compromiso ético en
              cada servicio.
            </p>
          </div>

          <div className="bg-[#14bddb] rounded-xl p-6 shadow-sm hover:shadow-md transition">
            <h3 className="text-xl font-semibold text-white mb-3 text-center tracking-wide">
              Valores
            </h3>
            <p className="text-white/95 leading-relaxed text-justify hyphens-auto">
              Respeto, empatía, ética, responsabilidad y vocación de servicio.
              Estos principios guían cada acción y atención que brindamos.
            </p>
          </div>
        </div>

      </div>
    </section>
  );
};

export default About;
