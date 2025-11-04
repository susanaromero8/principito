// En el archivo: SombreroElefante.js (Ejemplo simplificado)
import React, { forwardRef } from 'react';
import Elefante from './Elefante'; // La representación del elefante
import Sombrero from './Sombrero'; // La representación del sombrero

const SombreroElefante = forwardRef((props, ref) => {
	// Definimos el viewBox que usas en el cálculo
	const viewBox = '0 0 807.66827 223.32745';

	return (
		// El ref se adjunta al elemento SVG
		<svg
			ref={ref}
			viewBox={viewBox}
			xmlns="http://www.w3.org/2000/svg"
			width="100%"
			height="100%"
			fill="white"
		>
			{/* 1. Definición del ClipPath */}
			<defs>
				<clipPath id="clip-path">
					{/* 2. El círculo que controlas con GSAP */}
					<circle id="clip-circle" cx="0" cy="0" r="0" />
				</clipPath>
			</defs>

			{/* 3. La imagen que se ve por defecto (el Sombrero/Boa) */}
			<Sombrero />

			{/* 4. La imagen oculta (el Elefante) con el clipPath aplicado */}
			{/* Para que la animación funcione, debes asegurarte de que el componente Elefante
                esté visualmente *encima* o al menos en el mismo lugar que el Sombrero.
                Aplica un color de relleno diferente si quieres el efecto de revelado. */}
			<g clipPath="url(#clip-path)">
				{/* 5. Coloca el Elefante aquí. Debe ocupar el mismo espacio que el Sombrero */}
				<Elefante />
			</g>
		</svg>
	);
});

export default SombreroElefante;
