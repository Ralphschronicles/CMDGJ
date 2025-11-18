import React, { useState } from "react";
import { useNavigate } from "react-router-dom"; // IMPORTANTE
import { assets } from "../assets/assets";

const AppointmentReformulated = () => {
  const navigate = useNavigate(); // HOOK PARA NAVEGAR

  const [formData, setFormData] = useState({
    nombre: "",
    apellido: "",
    email: "",
    telefono: "",
    fecha: "",
    hora: "",
    doctor: "",
    especialidad: "",
    motivo: ""
  });

  const especialidades = [
    "Medicina General",
    "Cardiología",
    "Dermatología",
    "Pediatría",
    "Ginecología",
    "Ortopedia",
    "Neurología",
    "Oftalmología"
  ];

  const doctores = [
    { id: 1, nombre: "Dr. Carlos Rodríguez", especialidad: "Cardiología" },
    { id: 2, nombre: "Dra. María González", especialidad: "Pediatría" },
    { id: 3, nombre: "Dr. Javier López", especialidad: "Dermatología" },
    { id: 4, nombre: "Dra. Ana Martínez", especialidad: "Ginecología" }
  ];

  const horasDisponibles = [
    "08:00", "08:30", "09:00", "09:30", "10:00", "10:30",
    "11:00", "11:30", "14:00", "14:30", "15:00", "15:30",
    "16:00", "16:30", "17:00"
  ];

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });

    // SI CAMBIA ESPECIALIDAD -> NAVEGAR A /appointment
    if (e.target.name === "especialidad") {
      navigate("/appointment");
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Datos enviados:", formData);
    alert("Tu cita ha sido agendada con éxito.");
  };

  return (
    <div className="">

      <div className='flex flex-col md:flex-row flex-wrap bg-primary px-6 md:px-10 lg:px-20 pt-24 '>
        <div className='flex flex-col justify-center md:w-1/2 items-start gap-4 pb-12 '>
          <p className='text-3xl md:text-4xl lg:text-5xl text-white font-semibold leading-tight '>
            Agenda tu cita médica fácilmente
          </p>
          <p className='text-white/90 text-sm md:text-base'>
            Selecciona el especialista y la hora que mejor se ajuste a tu día.
          </p>
        </div>
        <div className='md:w-1/2 relative'>
          <img className='w-full md:absolute bottom-0 h-auto ' src={assets.header_img} alt='' />
        </div>
      </div>

      <div className="max-w-4xl mx-auto mt-14 bg-white p-8 rounded-2xl shadow-[0_6px_26px_rgba(0,0,0,0.35)]">
        <h2 className="text-3xl md:text-3xl font-bold text-gray-800 text-center mb-8  font-medium">
          Formulario de Reserva
        </h2>

        <form onSubmit={handleSubmit} className="space-y-7">

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <input type="text" name="nombre" placeholder="Nombre" onChange={handleChange} value={formData.nombre} required className="w-full px-4 py-3 border border-gray-400 bg-gray-200 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent transition-all" />
            <input type="text" name="apellido" placeholder="Apellido" onChange={handleChange} value={formData.apellido} required className="w-full px-4 py-3 border border-gray-400 bg-gray-200 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent transition-all" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <input type="email" name="email" placeholder="Correo electrónico" onChange={handleChange} value={formData.email} required className="w-full px-4 py-3 border border-gray-400 bg-gray-200 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent transition-all" />
            <input type="tel" name="telefono" placeholder="Teléfono" onChange={handleChange} value={formData.telefono} required className="w-full px-4 py-3 border border-gray-400 bg-gray-200 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent transition-all" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <select name="especialidad" value={formData.especialidad} onChange={handleChange} required className="w-full px-4 py-3 border border-gray-400 bg-gray-200 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent transition-all">
              <option value="">Selecciona una especialidad</option>
              {especialidades.map((e, i) => (
                <option key={i} value={e}>{e}</option>
              ))}
            </select>

            <select name="doctor" value={formData.doctor} onChange={handleChange} required className="w-full px-4 py-3 border border-gray-400 bg-gray-200 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent transition-all">
              <option value="">Selecciona un doctor</option>
              {doctores.map((d) => (
                <option key={d.id} value={d.nombre}>{d.nombre} ({d.especialidad})</option>
              ))}
            </select>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <input type="date" name="fecha" onChange={handleChange} value={formData.fecha} required min={new Date().toISOString().split("T")[0]} className="w-full px-4 py-3 border border-gray-400 bg-gray-200 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent transition-all" />

            <select name="hora" onChange={handleChange} value={formData.hora} required className="w-full px-4 py-3 border border-gray-400 bg-gray-200 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent transition-all">
              <option value="">Selecciona la hora</option>
              {horasDisponibles.map((h, i) => (
                <option key={i} value={h}>{h}</option>
              ))}
            </select>
          </div>

          <textarea name="motivo" placeholder="Motivo de la consulta" rows="4" onChange={handleChange} value={formData.motivo} required className="w-full px-4 py-3 border border-gray-500 bg-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent transition-all resize-none" />

          <button type="submit" className="bg-primary text-white w-full py-4 rounded-full font-medium hover:bg-primary-dark transition-all duration-300 hover:scale-[1.02]">
            Confirmar cita
          </button>

        </form>
      </div>
    </div>
  );
};

export default AppointmentReformulated;
