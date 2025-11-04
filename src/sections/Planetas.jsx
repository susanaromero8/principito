import React, { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

// Registrar ScrollTrigger (Aunque no se use directamente para scrub, es bueno tenerlo por si se usa refresh)
gsap.registerPlugin(ScrollTrigger);

// --- IMPORTACIONES DE IMÁGENES (Asegúrate de que estas rutas sean correctas) ---
import planet1 from '../assets/images/planet.svg';
import planet2 from '../assets/images/planet2.svg';
import planet3 from '../assets/images/planeta3.svg';
import planet4 from '../assets/images/planeta4.svg';
import planet5 from '../assets/images/planeta5.svg';
import planet6 from '../assets/images/planeta6.svg';
import avionetaImg from '../assets/images/avioneta.svg';

// --- ESTRUCTURA DE DATOS ---
const planetasData = [
	{
		id: 1,
		src: planet1,
		titulo: 'Planeta 1',
		tipo: 'Hogar del Principito',
		descripcion: 'Un pequeño planeta con tres volcanes y una rosa.',
	},
	{
		id: 2,
		src: planet2,
		titulo: 'Planeta 2',
		tipo: 'El Rey',
		descripcion: 'Cree gobernar todo el universo.',
	},
	{
		id: 3,
		src: planet3,
		titulo: 'Planeta 3',
		tipo: 'El Vanidoso',
		descripcion: 'Busca solo ser admirado.',
	},
	{
		id: 4,
		src: planet4,
		titulo: 'Planeta 4',
		tipo: 'El Bebedor',
		descripcion: 'Bebe para olvidar su vergüenza.',
	},
	{
		id: 5,
		src: planet5,
		titulo: 'Planeta 5',
		tipo: 'El Hombre de Negocios',
		descripcion: 'Cuenta estrellas creyendo que le pertenecen.',
	},
	{
		id: 6,
		src: planet6,
		titulo: 'Planeta 6',
		tipo: 'El Farolero',
		descripcion: 'Enciende y apaga su farol sin descanso.',
	},
];

export default function Planetas() {
	const avionetaRef = useRef(null);
	const mainContainerRef = useRef(null);
	const animatingRef = useRef(false);
	const currentPlanetIndexRef = useRef(0);

	useEffect(() => {
		const avioneta = avionetaRef.current;
		if (!avioneta) return;

		// --- 1. Animación de flotación de los planetas ---
		planetasData.forEach((planet) => {
			const el = document.getElementById(`planet-${planet.id}`);
			if (!el) return;
			gsap.to(el, {
				y: '+=20',
				repeat: -1,
				yoyo: true,
				duration: 2 + Math.random(),
				ease: 'sine.inOut',
			});
		});

		// --- 2. Función de Posicionamiento Inicial/Target ---
		const setAvionetaPosition = (planetIndex) => {
			const planetEl = document.getElementById(
				`planet-${planetasData[planetIndex].id}`
			);
			if (!planetEl || !mainContainerRef.current) return null;

			const mainRect = mainContainerRef.current.getBoundingClientRect();
			const rect = planetEl.getBoundingClientRect();

			// Coordenada X fija en la ventana (centro o lateral)
			const targetX =
				planetIndex % 2 === 0
					? window.innerWidth / 4
					: (window.innerWidth / 4) * 3 - 120;

			// Coordenada Y en la ventana (centro del planeta)
			const targetY = rect.top + rect.height / 2;

			// Coordenada Y RELATIVA al contenedor principal (para position: absolute)
			const absoluteY =
				rect.top + rect.height / 2 + window.scrollY - mainRect.top;

			return {
				targetX: targetX,
				targetY: targetY,
				absoluteY: absoluteY,
			};
		};

		// --- 3. Posición Inicial de la Avioneta ---
		const initialSetTimeout = setTimeout(() => {
			const initialPos = setAvionetaPosition(0);
			if (initialPos) {
				// Aplicamos la posición ABSOLUTA
				gsap.set(avioneta, {
					x: initialPos.targetX,
					y: initialPos.absoluteY,
					position: 'absolute',
				});
			}
		}, 300);

		// --- 4. Manejo del Scroll ---
		const handleScroll = () => {
			if (animatingRef.current) return;

			const index = currentPlanetIndexRef.current;
			const planet = planetasData[index];
			const planetEl = document.getElementById(`planet-${planet.id}`);
			const tituloEl = document.getElementById(`titulo-${planet.id}`);
			const descEl = document.getElementById(`desc-${planet.id}`);

			if (!planetEl) return;

			const rect = planetEl.getBoundingClientRect();
			const centerY = window.innerHeight / 2;
			const scrollDirection =
				window.scrollY > (window.lastScroll || 0) ? 'down' : 'up';
			window.lastScroll = window.scrollY;

			// Condición de trigger: El planeta actual está cerca del centro de la pantalla
			if (rect.top < centerY && rect.bottom > centerY) {
				animatingRef.current = true;

				const targetPos = setAvionetaPosition(index);
				if (!targetPos) return;

				// Bloquear scroll
				document.body.style.overflow = 'hidden';

				// Obtener posición actual de la avioneta en la pantalla
				const avionetaRect = avioneta.getBoundingClientRect();
				const currentScreenX = avionetaRect.left;
				const currentScreenY = avionetaRect.top;

				const tl = gsap.timeline({
					onComplete: () => {
						document.body.style.overflow = 'auto';
						animatingRef.current = false;

						// Avanzar al siguiente planeta si el scroll fue hacia abajo
						if (
							currentPlanetIndexRef.current < planetasData.length - 1 &&
							scrollDirection === 'down'
						) {
							currentPlanetIndexRef.current += 1;
						}

						// Calcular y setear la posición ABSOLUTA del siguiente planeta
						const nextPos = setAvionetaPosition(currentPlanetIndexRef.current);
						if (nextPos) {
							gsap.set(avioneta, {
								x: nextPos.targetX,
								y: nextPos.absoluteY,
								position: 'absolute',
							});
						}
					},
				});

				// PASO 1: Setear a FIXED para un movimiento estable en la pantalla
				tl.set(avioneta, {
					x: currentScreenX,
					y: currentScreenY,
					position: 'fixed',
				});

				// PASO 2: Animar la Avioneta a la posición central de la ventana
				tl.to(
					avioneta,
					{
						x: targetPos.targetX - 56, // Ajuste para centrar (w-28 / 2 = 14 * 4 = 56)
						y: targetPos.targetY - 56, // Ajuste para centrar (w-28 / 2 = 14 * 4 = 56)
						scale: 1.2,
						duration: 2,
						ease: 'power1.inOut',
					},
					0
				);

				// Animación del Planeta y Textos (simultánea)
				tl.to(planetEl, { scale: 1.5, duration: 1.5, ease: 'power1.inOut' }, 0);
				tl.to(tituloEl, { scale: 1.2 }, '<0.2');
				tl.to(descEl, { autoAlpha: 1, scale: 1.1 }, '<0.2');

				// Revertir animación después de un tiempo
				tl.to(
					planetEl,
					{ scale: 1, duration: 1.5, ease: 'power1.inOut' },
					'+=1.5'
				);
				tl.to(tituloEl, { scale: 1 }, '<0');
				tl.to(descEl, { autoAlpha: 0, scale: 1 }, '<0');
				tl.to(avioneta, { scale: 1 }, '<0');
			}
		};

		window.addEventListener('scroll', handleScroll);

		return () => {
			window.removeEventListener('scroll', handleScroll);
			clearTimeout(initialSetTimeout);
			// Limpieza de todos los GSAP tweens activos
			gsap.killTweensOf(avioneta);
			planetasData.forEach((planet) => {
				const el = document.getElementById(`planet-${planet.id}`);
				if (el) gsap.killTweensOf(el);
			});
		};
	}, []);

	return (
		<div
			ref={mainContainerRef}
			className="relative bg-[#012A4A] px-20 py-40"
			style={{ minHeight: '5000px' }} // Altura grande para asegurar el scroll
		>
			{/* Avioneta: Debe ser absoluta dentro del contenedor mainContainerRef */}
			<img
				ref={avionetaRef}
				src={avionetaImg}
				alt="Avioneta"
				className="absolute w-28 h-28 z-20"
				style={{
					// Esto desactiva el CSS transition para que GSAP tenga el control total
					transform: 'translate3d(0, 0, 0)',
					transition: 'none',
					transformOrigin: '50% 50%',
				}}
			/>

			{/* Planetas */}
			<div className="relative z-10">
				{planetasData.map((planet, i) => {
					const isLeft = i % 2 === 0;
					return (
						<div
							key={planet.id}
							// Aumento la separación entre planetas
							className="flex justify-center items-center mb-[800px] px-60 pt-40"
							style={{ justifyContent: isLeft ? 'flex-start' : 'flex-end' }}
						>
							<div className="relative">
								<img
									id={`planet-${planet.id}`}
									src={planet.src}
									alt={planet.titulo}
									className="w-[300px] drop-shadow-2xl"
									style={{ transition: 'transform 0.3s ease' }}
								/>
								<div className="absolute inset-0 flex flex-col items-center justify-center text-white font-bold text-xl drop-shadow-md">
									<div id={`titulo-${planet.id}`}>{planet.titulo}</div>
									<div
										id={`desc-${planet.id}`}
										className="text-sm mt-2 opacity-0 text-center max-w-xs transform scale-1"
									>
										{planet.tipo}: {planet.descripcion}
									</div>
								</div>
							</div>
						</div>
					);
				})}
			</div>
		</div>
	);
}
