import React from 'react';
import Section1 from '../sections/homepage/Section1.jsx';
import Section2 from '../sections/homepage/Section2.jsx';
import Section3 from '../sections/homepage/Section3.jsx';
import Section4 from '../sections/homepage/Section4.jsx';
import Section5 from '../sections/homepage/Section5.jsx';
import Section6 from '../sections/homepage/Section6.jsx';
import Section7 from '../sections/homepage/Section7.jsx';
import Section8 from '../sections/homepage/Section8.jsx';
import Section9 from '../sections/homepage/Section9.jsx';
import Boletin from  '../components/Boletin.jsx'

const HomePage = () => {
  return (
    <>
      <Section1 />
      <Section2 />
      <Section3 />
      <Section4 />
      <Section5 />
      <Section6 />
      <Section7 />
      <Section8 />
      <Section9 />
      <Boletin/>
    </>
  );
};

export default HomePage;