import React from 'react';
import Principal from '../sections/Principal';
import Prince from '../sections/Prince';
import Frase from '../sections/Frase';
import Elefante from '../components/Elefante';
import Flor from '../sections/Flor';
import Carrusel from '../sections/Carrusel';
import Personajes from '../sections/Personajes';
import Planetas from '../sections/Planetas2';

const Home = () => {
	return (
		<>
			<Principal />
			<Frase />
			<Personajes />
			<Planetas />
			<Carrusel />
		</>
	);
};

export default Home;
