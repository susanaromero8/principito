import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import SombreroElefante from '../components/SombreroElefante';
import '../App.css';

const Frase = () => {
	// Referencias para el contenedor y el SVG
	const svgWrapperRef = useRef(null);
	const svgRef = useRef(null);

	useEffect(() => {
		const svgWrapper = svgWrapperRef.current;
		if (!svgWrapper) return;

		// Debemos buscar el círculo por ID ya que es un elemento interno del SVG
		const clipCircle = document.getElementById('clip-circle');
		if (!clipCircle) return;

		// 1. Estado inicial: El círculo de clip es invisible
		gsap.set(clipCircle, { attr: { r: 0 } });

		const handleMouseMove = (e) => {
			// Obtenemos la posición del contenedor (div wrapper)
			const rect = svgWrapper.getBoundingClientRect();

			// Calculamos la posición del cursor relativa al div wrapper.
			const mouseX = e.clientX - rect.left;
			const mouseY = e.clientY - rect.top;

			// Para que la animación se aplique correctamente al SVG,
			// necesitamos escalar las coordenadas del mouse al viewBox del SVG.
			// Los viewbox del sombrero es: 0 0 807.66827 223.32745

			const viewBoxWidth = 807.66827;
			const viewBoxHeight = 223.32745;

			// Escalar las coordenadas del mouse a las coordenadas del viewBox
			const scaledX = (mouseX / rect.width) * viewBoxWidth;
			const scaledY = (mouseY / rect.height) * viewBoxHeight;

			// 2. Animación: Revelar el elefante siguiendo el cursor
			gsap.to(clipCircle, {
				duration: 0.3,
				ease: 'power2.out',
				attr: {
					// Aplicamos las coordenadas escaladas
					cx: scaledX,
					cy: scaledY,
					r: 100, // Radio visible del halo (ajusta este valor para el tamaño del "flash")
				},
				overwrite: true,
			});
		};

		const handleMouseLeave = () => {
			// 3. Ocultar: Reducir el círculo a cero
			gsap.to(clipCircle, {
				duration: 0.5,
				ease: 'power2.out',
				attr: { r: 0 },
			});
		};

		svgWrapper.addEventListener('mousemove', handleMouseMove);
		svgWrapper.addEventListener('mouseleave', handleMouseLeave);

		return () => {
			svgWrapper.removeEventListener('mousemove', handleMouseMove);
			svgWrapper.removeEventListener('mouseleave', handleMouseLeave);
		};
	}, []);
	return (
		<div className="flex flex-col items-center justify-between px-10 py-32 gap-2 lg:gap-8 bg-black z-20">
			<div ref={svgWrapperRef} className="w-full h-64">
				<SombreroElefante ref={svgRef} />
			</div>
			<div>
				<h2
					className="text-lg lg:text-4xl p-2 text-white"
					style={{ fontFamily: 'var(--font-cursive)' }}
				>
					Lo esencial es invisible a los ojos
				</h2>
			</div>
		</div>
	);
};

export default Frase;
