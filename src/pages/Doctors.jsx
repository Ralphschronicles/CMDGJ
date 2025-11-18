import React, { useContext } from 'react'
import { useParams } from 'react-router-dom'
import { AppContext } from '../context/AppContext'   // <-- AGREGA ESTO ✅


const Doctors = () => {
  const { speciality } = useParams()
  const { doctors } = useContext(AppContext)

  // Si hay especialidad en la URL, filtramos
  const filteredDoctors = speciality
    ? doctors.filter(doc => doc.speciality === decodeURIComponent(speciality))
    : doctors

  return (
    <div className="py-12">
      <h1 className="text-3xl font-bold text-gray-800 mb-8">
        {speciality ? `Doctores en ${decodeURIComponent(speciality)}` : 'Todos los Doctores'}
      </h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredDoctors.map((doc, index) => (
          <div key={index} className="p-6 bg-white border border-gray-200 rounded-xl shadow-sm hover:shadow-lg transition">
            
            <img
              src={doc.image}
              alt={doc.name}
              className="w-full h-56 object-cover rounded-lg mb-4"
            />

            <h2 className="text-xl font-semibold text-gray-900">{doc.name}</h2>
            <p className="text-primary font-medium">{doc.speciality}</p>

            <p className="text-gray-600 text-sm mt-2">
              {doc.experience} años de experiencia
            </p>

          </div>
        ))}
      </div>

      {filteredDoctors.length === 0 && (
        <p className="text-center text-gray-500 mt-10">
          No hay doctores en esta especialidad.
        </p>
      )}
    </div>
  )
}

export default Doctors
