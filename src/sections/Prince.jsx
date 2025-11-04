import React, { useRef } from 'react';
import PrinceImage from '../assets/images/prince.svg';
import CometaImage from '../assets/images/cometa.svg';
import { gsap } from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';

gsap.registerPlugin(useGSAP, ScrollTrigger, SplitText);

const Prince = () => {
	const princeRef = useRef(null);

	useGSAP(
		() => {
			// 1. Crear el Timeline del cometa (inicialmente invisible o fuera de pantalla)
			const cometTimeline = gsap.timeline({ paused: true });

			// Animación del cometa: aparecer, moverse en diagonal y desaparecer.
			cometTimeline.fromTo(
				'.cometa-svg', // Selector del cometa
				{
					x: '100vw', // Empieza fuera a la derecha
					y: '-100vh', // Empieza fuera arriba
					opacity: 0,
					scale: 0.2, // Empieza pequeño
					rotation: 45, // Rotación inicial
				},
				{
					x: '-100vw', // Se mueve hacia la izquierda
					y: '100vh', // Se mueve hacia abajo
					opacity: 1,
					scale: 1, // Crece durante el vuelo
					rotation: 180,
					duration: 4,
					ease: 'power1.inOut', // Curva de movimiento
				}
			);

			// 2. Crear el ScrollTrigger para controlar el Timeline
			ScrollTrigger.create({
				trigger: princeRef.current,
				start: 'top top',
				end: 'bottom top',
				pin: true,
				pinSpacing: false,
				scrub: 1,
			});
			// Opcional: Para el caso de que la sección Principal esté 'pineada',
			// el trigger más apropiado podría ser un ScrollTrigger.create({})
			// con un punto de inicio/final después del pin del Principal.
			// Si la sección Principal mide 100vh, el pin termina en `scroller-end`.
			// Puedes usar una etiqueta o el final exacto.
		},
		{ scope: princeRef }
	);

	return (
		<>
			<div
				ref={princeRef}
				className="h-screen relative z-20 flex items-end justify-end border border-red-500 "
			>
				<img src={PrinceImage} alt="Principe" className="w-4xl h-auto" />
				<img
					src={CometaImage}
					alt="Cometa"
					className="cometa-svg absolute w-4xl h-auto"
					style={{ visibility: 'hidden' }} // Oculto inicialmente con CSS
				/>
			</div>
		</>
	);
};

export default Prince;
