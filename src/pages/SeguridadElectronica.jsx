import React from 'react';
import SeccionSeguridadElectronica from '../sections/seguridad/seguridadElectronica';
import Boletin from  '../components/Boletin.jsx'

const SeguridadElectronica = () => {
  return (
    <main>
      <SeccionSeguridadElectronica />
      <Boletin/>
    </main>
  );
};

export default SeguridadElectronica;