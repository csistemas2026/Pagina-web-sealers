import React from 'react'
import Header from '../components/Header'; // Importa el que ya existe
import Footer from '../components/Footer'; // Importa el que ya existe
import WhatsAppButton from '../components/WhatsAppButton';
import Course from '../sections/cursos/course.jsx';
import Boletin from  '../components/Boletin.jsx'

export const Cursos = () => {
  return (
    <Course />
    <Boletin/>
  )
}
export default Cursos;