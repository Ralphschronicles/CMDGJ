import { Route, Routes } from 'react-router-dom'
import Home from './pages/Home'
import About from './pages/About'
import Contact from './pages/Contact'
import Doctors from './pages/Doctors'
import MyAppointments from './pages/MyAppointments'
import MyProfile from './pages/MyProfile'
import Appointment from './pages/Appointment'
import Navbar from './components/Navbar'
import Footer from './components/Footer'

const App = () => {
  return (
    <div className="mx-4 sm:mx-[10%]">
      <Navbar />

      <Routes>

        <Route path="/" element={<Home />} />

        {/* Sobre Nosotros */}
        <Route path="/sobre-nosotros" element={<About />} />

        {/* Contacto */}
        <Route path="/contacto" element={<Contact />} />

        {/* Página de doctores */}
        <Route path="/doctores" element={<Doctors />} />

        {/* Doctores filtrados por especialidad */}
        <Route path="/doctors/:speciality" element={<Doctors />} />

        <Route path="/my-appointments" element={<MyAppointments />} />
        <Route path="/my-profile" element={<MyProfile />} />
        <Route path="/appointment" element={<Appointment />} />
      </Routes>

      <Footer />
    </div>
  )
}

export default App
