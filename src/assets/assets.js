import appointment_img from './appointment_img.png'
import header_img from './header_img.png'
import group_profiles from './group_profiles.png'
import profile_pic from './profile_pic.png'
import contact_image from './contact_image.png'
import about_image from './about_image.png'
import logo from './logo.png'
import dropdown_icon from './dropdown_icon.svg'
import menu_icon from './menu_icon.svg'
import cross_icon from './cross_icon.png'
import chats_icon from './chats_icon.svg'
import verified_icon from './verified_icon.svg'
import arrow_icon from './arrow_icon.svg'
import info_icon from './info_icon.svg'
import upload_icon from './upload_icon.png'
import stripe_logo from './stripe_logo.png'
import razorpay_logo from './razorpay_logo.png'
import doc1 from './doc1.png'
import doc2 from './doc2.png'
import doc3 from './doc3.png'
import doc4 from './doc4.png'
import doc5 from './doc5.png'
import doc6 from './doc6.png'
import doc7 from './doc7.png'
import doc8 from './doc8.png'
import doc9 from './doc9.png'
import doc10 from './doc10.png'
import doc11 from './doc11.png'
import doc12 from './doc12.png'
import doc13 from './doc13.png'
import doc14 from './doc14.png'
import doc15 from './doc15.png'
import General_physician from './General_physician.svg'
import Gynecologist from './Gynecologist.svg'
import Pediatricians from './Pediatricians.svg'
import Gastroenterologist from './Gastroenterologist.svg'
// Importa los nuevos íconos para las especialidades
import Cardiologist from './Cardiologist.png'
import Laboratory from './Laboratory.png'
import Ophthalmologist from './Ophthalmologist.png'
import ENT from './ENT.png'
import Urologist from './Urologist.png'
import Sonography from './Sonography.png'

export const assets = {
    appointment_img,
    header_img,
    group_profiles,
    logo,
    chats_icon,
    verified_icon,
    info_icon,
    profile_pic,
    arrow_icon,
    contact_image,
    about_image,
    menu_icon,
    cross_icon,
    dropdown_icon,
    upload_icon,
    stripe_logo,
    razorpay_logo
}

export const specialityData = [
    {
        speciality: 'Médico General',
        image: General_physician
    },
    {
        speciality: 'Otorrinolaringología',
        image: ENT
    },
    {
        speciality: 'Ginecología',
        image: Gynecologist
    },
    {
        speciality: 'Oftalmología',
        image: Ophthalmologist
    },
    {
        speciality: 'Cardiología',
        image: Cardiologist
    },
   /* {
        speciality: 'Laboratorio Clínico',
        image: Laboratory
    },
    {
        speciality: 'Urología',
        image: Urologist
    },*/
    {
        speciality: 'Sonografía',
        image: Sonography
    },
    {
        speciality: 'Pediatría',
        image: Pediatricians
    },
    {
        speciality: 'Gastroenterología',
        image: Gastroenterologist
    }
]


export const doctors = [
    {
        _id: 'doc1',
        name: 'Dr. Ricardo Jiménez',
        image: doc1,
        speciality: 'Médico General',
        degree: 'MBBS',
        experience: '4 Años',
        about: 'El Dr. Jiménez tiene un fuerte compromiso con brindar atención médica integral, centrándose en medicina preventiva, diagnóstico temprano y estrategias de tratamiento efectivas. El Dr. Jiménez tiene un fuerte compromiso con brindar atención médica integral, centrándose en medicina preventiva, diagnóstico temprano y estrategias de tratamiento efectivas.',
        fees: 50,
        address: {
            line1: '17th Cross, Richmond',
            line2: 'Circle, Ring Road, London'
        }
    },
    {
        _id: 'doc2',
        name: 'Dra. Emilia López',
        image: doc2,
        speciality: 'Ginecólogo',
        degree: 'MBBS',
        experience: '3 Años',
        about: 'La Dra. López tiene un fuerte compromiso con brindar atención médica integral, centrándose en medicina preventiva, diagnóstico temprano y estrategias de tratamiento efectivas. La Dra. López tiene un fuerte compromiso con brindar atención médica integral, centrándose en medicina preventiva, diagnóstico temprano y estrategias de tratamiento efectivas.',
        fees: 60,
        address: {
            line1: '27th Cross, Richmond',
            line2: 'Circle, Ring Road, London'
        }
    },
    {
        _id: 'doc3',
        name: 'Dra. Sara Pérez',
        image: doc3,
        speciality: 'Dermatólogo',
        degree: 'MBBS',
        experience: '1 Año',
        about: 'La Dra. Pérez tiene un fuerte compromiso con brindar atención médica integral, centrándose en medicina preventiva, diagnóstico temprano y estrategias de tratamiento efectivas. La Dra. Pérez tiene un fuerte compromiso con brindar atención médica integral, centrándose en medicina preventiva, diagnóstico temprano y estrategias de tratamiento efectivas.',
        fees: 30,
        address: {
            line1: '37th Cross, Richmond',
            line2: 'Circle, Ring Road, London'
        }
    },
    {
        _id: 'doc4',
        name: 'Dr. Cristóbal García',
        image: doc4,
        speciality: 'Pediatra',
        degree: 'MBBS',
        experience: '2 Años',
        about: 'El Dr. García tiene un fuerte compromiso con brindar atención médica integral, centrándose en medicina preventiva, diagnóstico temprano y estrategias de tratamiento efectivas. El Dr. García tiene un fuerte compromiso con brindar atención médica integral, centrándose en medicina preventiva, diagnóstico temprano y estrategias de tratamiento efectivas.',
        fees: 40,
        address: {
            line1: '47th Cross, Richmond',
            line2: 'Circle, Ring Road, London'
        }
    },
    {
        _id: 'doc5',
        name: 'Dra. Jennifer Rodríguez',
        image: doc5,
        speciality: 'Neurólogo',
        degree: 'MBBS',
        experience: '4 Años',
        about: 'La Dra. Rodríguez tiene un fuerte compromiso con brindar atención médica integral, centrándose en medicina preventiva, diagnóstico temprano y estrategias de tratamiento efectivas. La Dra. Rodríguez tiene un fuerte compromiso con brindar atención médica integral, centrándose en medicina preventiva, diagnóstico temprano y estrategias de tratamiento efectivas.',
        fees: 50,
        address: {
            line1: '57th Cross, Richmond',
            line2: 'Circle, Ring Road, London'
        }
    },
    {
        _id: 'doc6',
        name: 'Dr. Andrés Williams',
        image: doc6,
        speciality: 'Neurólogo',
        degree: 'MBBS',
        experience: '4 Años',
        about: 'El Dr. Williams tiene un fuerte compromiso con brindar atención médica integral, centrándose en medicina preventiva, diagnóstico temprano y estrategias de tratamiento efectivas. El Dr. Williams tiene un fuerte compromiso con brindar atención médica integral, centrándose en medicina preventiva, diagnóstico temprano y estrategias de tratamiento efectivas.',
        fees: 50,
        address: {
            line1: '57th Cross, Richmond',
            line2: 'Circle, Ring Road, London'
        }
    },
    {
        _id: 'doc7',
        name: 'Dr. Cristóbal Díaz',
        image: doc7,
        speciality: 'Médico General',
        degree: 'MBBS',
        experience: '4 Años',
        about: 'El Dr. Díaz tiene un fuerte compromiso con brindar atención médica integral, centrándose en medicina preventiva, diagnóstico temprano y estrategias de tratamiento efectivas. El Dr. Díaz tiene un fuerte compromiso con brindar atención médica integral, centrándose en medicina preventiva, diagnóstico temprano y estrategias de tratamiento efectivas.',
        fees: 50,
        address: {
            line1: '17th Cross, Richmond',
            line2: 'Circle, Ring Road, London'
        }
    },
    {
        _id: 'doc8',
        name: 'Dr. Timoteo Blanco',
        image: doc8,
        speciality: 'Ginecólogo',
        degree: 'MBBS',
        experience: '3 Años',
        about: 'El Dr. Blanco tiene un fuerte compromiso con brindar atención médica integral, centrándose en medicina preventiva, diagnóstico temprano y estrategias de tratamiento efectivas. El Dr. Blanco tiene un fuerte compromiso con brindar atención médica integral, centrándose en medicina preventiva, diagnóstico temprano y estrategias de tratamiento efectivas.',
        fees: 60,
        address: {
            line1: '27th Cross, Richmond',
            line2: 'Circle, Ring Road, London'
        }
    },
    {
        _id: 'doc9',
        name: 'Dra. Eva Mitchell',
        image: doc9,
        speciality: 'Dermatólogo',
        degree: 'MBBS',
        experience: '1 Año',
        about: 'La Dra. Mitchell tiene un fuerte compromiso con brindar atención médica integral, centrándose en medicina preventiva, diagnóstico temprano y estrategias de tratamiento efectivas. La Dra. Mitchell tiene un fuerte compromiso con brindar atención médica integral, centrándose en medicina preventiva, diagnóstico temprano y estrategias de tratamiento efectivas.',
        fees: 30,
        address: {
            line1: '37th Cross, Richmond',
            line2: 'Circle, Ring Road, London'
        }
    },
    {
        _id: 'doc10',
        name: 'Dr. Jeffrey Reyes',
        image: doc10,
        speciality: 'Pediatra',
        degree: 'MBBS',
        experience: '2 Años',
        about: 'El Dr. Reyes tiene un fuerte compromiso con brindar atención médica integral, centrándose en medicina preventiva, diagnóstico temprano y estrategias de tratamiento efectivas. El Dr. Reyes tiene un fuerte compromiso con brindar atención médica integral, centrándose en medicina preventiva, diagnóstico temprano y estrategias de tratamiento efectivas.',
        fees: 40,
        address: {
            line1: '47th Cross, Richmond',
            line2: 'Circle, Ring Road, London'
        }
    },
    {
        _id: 'doc11',
        name: 'Dra. Zoe Kelly',
        image: doc11,
        speciality: 'Neurólogo',
        degree: 'MBBS',
        experience: '4 Años',
        about: 'La Dra. Kelly tiene un fuerte compromiso con brindar atención médica integral, centrándose en medicina preventiva, diagnóstico temprano y estrategias de tratamiento efectivas. La Dra. Kelly tiene un fuerte compromiso con brindar atención médica integral, centrándose en medicina preventiva, diagnóstico temprano y estrategias de tratamiento efectivas.',
        fees: 50,
        address: {
            line1: '57th Cross, Richmond',
            line2: 'Circle, Ring Road, London'
        }
    },
    {
        _id: 'doc12',
        name: 'Dr. Patricio Hernández',
        image: doc12,
        speciality: 'Neurólogo',
        degree: 'MBBS',
        experience: '4 Años',
        about: 'El Dr. Hernández tiene un fuerte compromiso con brindar atención médica integral, centrándose en medicina preventiva, diagnóstico temprano y estrategias de tratamiento efectivas. El Dr. Hernández tiene un fuerte compromiso con brindar atención médica integral, centrándose en medicina preventiva, diagnóstico temprano y estrategias de tratamiento efectivas.',
        fees: 50,
        address: {
            line1: '57th Cross, Richmond',
            line2: 'Circle, Ring Road, London'
        }
    },
    {
        _id: 'doc13',
        name: 'Dra. Cloe Evans',
        image: doc13,
        speciality: 'Médico General',
        degree: 'MBBS',
        experience: '4 Años',
        about: 'La Dra. Evans tiene un fuerte compromiso con brindar atención médica integral, centrándose en medicina preventiva, diagnóstico temprano y estrategias de tratamiento efectivas. La Dra. Evans tiene un fuerte compromiso con brindar atención médica integral, centrándose en medicina preventiva, diagnóstico temprano y estrategias de tratamiento efectivas.',
        fees: 50,
        address: {
            line1: '17th Cross, Richmond',
            line2: 'Circle, Ring Road, London'
        }
    },
    {
        _id: 'doc14',
        name: 'Dr. Raúl Martínez',
        image: doc14,
        speciality: 'Ginecólogo',
        degree: 'MBBS',
        experience: '3 Años',
        about: 'El Dr. Martínez tiene un fuerte compromiso con brindar atención médica integral, centrándose en medicina preventiva, diagnóstico temprano y estrategias de tratamiento efectivas. El Dr. Martínez tiene un fuerte compromiso con brindar atención médica integral, centrándose en medicina preventiva, diagnóstico temprano y estrategias de tratamiento efectivas.',
        fees: 60,
        address: {
            line1: '27th Cross, Richmond',
            line2: 'Circle, Ring Road, London'
        }
    },
    {
        _id: 'doc15',
        name: 'Dra. Amelia Hill',
        image: doc15,
        speciality: 'Dermatólogo',
        degree: 'MBBS',
        experience: '1 Año',
        about: 'La Dra. Hill tiene un fuerte compromiso con brindar atención médica integral, centrándose en medicina preventiva, diagnóstico temprano y estrategias de tratamiento efectivas. La Dra. Hill tiene un fuerte compromiso con brindar atención médica integral, centrándose en medicina preventiva, diagnóstico temprano y estrategias de tratamiento efectivas.',
        fees: 30,
        address: {
            line1: '37th Cross, Richmond',
            line2: 'Circle, Ring Road, London'
        }
    }
]