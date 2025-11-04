import React from 'react';
import { gsap } from 'gsap';
import { useGSAP } from '@gsap/react';
import { useRef } from 'react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import nube from '../assets/images/nube.svg';
import nubeTopRight from '../assets/images/nube7.svg';
import nubeTopLeft from '../assets/images/nube10.svg';
import PrinceImage from '../assets/images/prince.svg';
import CometaImage from '../assets/images/cometa.svg';

gsap.registerPlugin(useGSAP, ScrollTrigger, SplitText);

const Principal = () => {
	const heroRef = useRef(null);
	const princeRef = useRef(null);
	const cometRef = useRef(null);

	useGSAP(
		() => {
			const cometAnimationDuration = 500;

			// 1. PIN de la sección HERO
			ScrollTrigger.create({
				trigger: heroRef.current,
				start: 'top top',
				end: `bottom top`,
				pin: true,
				pinSpacing: false,
				scrub: 1,
			});

			gsap.from(princeRef, {
				x: '-200vw',
				y: '-100vh',
				translateX: -100,
				ease: 'back.out(1.7)',
			});

			// 2. PIN de la sección PRINCE

			// 3. ANIMACIÓN DEL COMETA - Usando la referencia 'cometRef.current'
			const cometElement = cometRef.current;

			// Estado inicial del cometa (fuera de pantalla)
			gsap.from('.prince', {
				y: '200vh',
				rotation: -10,
				scale: 0.2,
				opacity: 0,
				zIndex: 99,
			});

			gsap.from('.cometa-svg', {
				y: '-100vh',
				x: '100vw',
				rotation: -10,
				scale: 0.2,
				opacity: 0,
				duration: 1,
				delay: 5,
				zIndex: 1,
			});
			// Animación:

			// --- Animaciones existentes que NO dependen del scroll ---

			// Animación de texto (CORRECCIÓN: Se elimina la duplicación)
			SplitText.create('h1', {
				type: 'lines, words',
				mask: 'lines',
				autoSplit: true,
				delay: 1,
				onSplit(self) {
					gsap.from(self.words, {
						y: 100,
						opacity: 0,
						stagger: 0.1,
					});
				},
			});

			// Animaciones de Nubes
			// ... (El resto de tus animaciones de nubes se mantienen) ...
			gsap.from('.nube', {
				scale: 1,
				opacity: 0,
				translateX: -100,
				zIndex: 15,
				transformOrigin: 'center center',
				duration: 5,
				delay: 1.5,
				ease: 'back.out(1.7)',
				onComplete: () => {
					gsap.to('.nube', {
						duration: 10,
						ease: 'linear',
						translateX: -50,
					});
				},
			});
			gsap.from('.nube-left', {
				scale: 1,
				opacity: 0,

				translateX: -100,
				transformOrigin: 'center center',
				duration: 5,
				ease: 'back.out(1.7)',
				onComplete: () => {
					gsap.to('.nube', {
						duration: 10,
						ease: 'linear',
						translateX: -50,
					});
				},
			});
			gsap.from('.nube-right', {
				scale: 1,
				opacity: 0,
				delay: 1,
				translateX: 50,
				transformOrigin: 'center center',
				duration: 5,
				ease: 'back.out(1.7)',
				onComplete: () => {
					gsap.to('.nube-right', {
						duration: 10,
						ease: 'linear',
						translateX: 50,
					});
				},
			});
		},
		{ scope: heroRef }
	);

	return (
		<>
			<div ref={heroRef} className="relative overflow-hidden w-full -z-30">
				<img
					ref={cometRef} // Usamos la referencia
					src={CometaImage}
					alt="Cometa"
					className="cometa-svg absolute w-4xl h-auto"
				/>
				<div className="nube absolute z-1 top-0 left-0 opacity-80">
					<img src={nubeTopLeft} alt="nube 1" className="w-2xl" />
				</div>
				<div className="nube-left absolute  bottom-0 left-0 opacity-80">
					<img src={nube} alt="nube 1" className="w-2xl" />
				</div>
				<div className="nube-right absolute  top-0 right-0 opacity-80">
					<img src={nubeTopRight} alt="nube 12" className="w-2xl" />
				</div>

				<div className="h-screen bg-cover bg-center bg-[url('./assets/images/background.svg')] w-full flex flex-col  justify-end items-center">
					<div className="flex  justify-center items-center">
						<h1 className="font-bold uppercase text-white text-4xl font-sans">
							The Little Prince
						</h1>
					</div>
					<div
						ref={princeRef}
						className="prince flex justify-end w-full -scale-z-100 "
					>
						<img src={PrinceImage} alt="Principe" className="w-4xl h-auto" />
					</div>
				</div>
			</div>
		</>
	);
};

export default Principal;
