import React, { useState } from 'react'
import { assets } from '../assets/assets'
import { NavLink, useNavigate } from 'react-router-dom'

const Navbar = () => {
  const navigate = useNavigate()
  const [showMenu, setShowMenu] = useState(false)
  const [token, setToken] = useState(true)

  return (
    <div className='flex justify-between items-center py-4 text-sm border-b border-b-gray-400'>

      {/* LOGO */}
      <img
        className='w-60 cursor-pointer'
        src={assets.logo}
        alt='Logo'
        onClick={() => navigate('/')}
      />

      {/* MENU EN DESKTOP */}
      <ul className='hidden md:flex items-start gap-6 font-medium text-base mr-60'>
        {[
          { name: 'Inicio', path: '/' },
          { name: 'Doctores', path: '/doctores' },
          { name: 'Sobre Nosotros', path: '/sobre-nosotros' },
          { name: 'Contáctanos', path: '/contacto' },
        ].map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) =>
              `relative py-1 text-gray-600 hover:text-[#14bddb] transition-colors duration-300
               after:absolute after:left-0 after:bottom-0 after:h-[2px] after:w-0 
               after:bg-[#14bddb] after:transition-all after:duration-300 hover:after:w-full 
               ${isActive ? 'text-[#14bddb] after:w-full' : ''}`
            }
          >
            {item.name}
          </NavLink>
        ))}
      </ul>

      {/* PERFIL / LOGIN */}
      <div className='flex items-center gap-4'>
        {token ? (
          <div className='flex items-center gap-2 cursor-pointer group relative'>
            <img className='w-8 rounded-full' src={assets.profile_pic} alt='Foto de perfil' />
            <img className='w-2.5' src={assets.dropdown_icon} alt='Desplegar menú' />

            <div className='absolute top-0 right-0 pt-14 text-base font-medium text-gray-600 z-20 hidden group-hover:block'>
              <div className='bg-stone-100 shadow-lg rounded-lg flex flex-col gap-4 p-4 w-40'>
                <p onClick={() => navigate('/my-profile')} className='hover:text-black cursor-pointer'>Mi Perfil</p>
                <p onClick={() => navigate('/my-appointments')} className='hover:text-black cursor-pointer'>Citas</p>
                <p onClick={() => setToken(false)} className='hover:text-black cursor-pointer'>Cerrar Sesión</p>
              </div>
            </div>
          </div>
        ) : (
          <button
            onClick={() => navigate('/login')}
            className='bg-[#14bddb] text-white px-8 py-3 rounded-full hover:bg-[#0fa4c2] transition-colors md:block'
          >
            Regístrate
          </button>
        )}
      </div>

    </div>
  )
}

export default Navbar
