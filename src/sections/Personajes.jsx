import { gsap } from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useRef } from 'react';
import personajes from '../components/personajesData';

gsap.registerPlugin(useGSAP, ScrollTrigger);

const Personajes = () => {
	const persoRef = useRef(null);
	const personajesRef = useRef(null);

	useGSAP(() => {
		const projectsWidth = personajesRef.current.scrollWidth;
		const scrollDistance = projectsWidth - window.innerWidth;

		gsap.to(personajesRef.current, {
			x: -scrollDistance,
			ease: 'linear',
			scrollTrigger: {
				trigger: persoRef.current,
				start: 'center center',
				end: () => `+=${projectsWidth}`,
				pin: true,
				scrub: 1,
				anticipatePin: 1,
				invalidateOnRefresh: true,
			},
		});
	});
	return (
		<>
			<div
				ref={persoRef}
				className="min-h-screen bg-[#002C61] text-black py-20 px-10 lg:py-20 overflow-hidden lg:px-20"
			>
				{/* Title Wrapper */}
				<div className="main-container pb-8 lg:pb-12 flex max-md:flex-col gap-6 justify-between items-start md:items-end">
					<div className="">
						<h2 className="mb-3 text-xl lg:text-4xl font-bold text-white w-full">
							Mirar con el Corazón: <br />
							El Legado del Principito
						</h2>
						<p className="text-lg lg:text-xl text-sm lg:w-xl text-white">
							Los adultos aman las cifras, pero el Principito nos enseñó que la
							verdadera riqueza está en lo invisible. Esta sección es un viaje a
							través de la sabiduría del Zorro y las lecciones del desierto.
							Cierra los ojos y mira con el corazón. Aquí están las frases que
							cambiaron el mundo.
						</p>
					</div>
				</div>
				<div ref={personajesRef}>
					{/* Personajes */}
					<div className="flex gap-4 lg:gap-8 ms-4 lg:ms-[40%] mt-6">
						{personajes.map(({ id, name, image, frase }) => (
							<div
								href={frase}
								key={id}
								className="relative p-10 gap-6 rounded-2xl w-full items-center flex justify-center min-w-[340px] lg:min-w-xl h-72 lg:h-96 block overflow-hidden group bg-[#872623]"
							>
								<img
									src={image}
									alt={name}
									className="w-32  transition-transform duration-300 group-hover:scale-105"
								/>
								<div className="flex gap-4 flex-col">
									<h3 className="text-white text-xl lg:text-3xl  uppercase leading-[1.4] font-heading font-bold rounded-full">
										{name}
									</h3>
									<p className="text-white text-sm lg:text-lg">{frase}</p>
								</div>
							</div>
						))}
					</div>
				</div>
			</div>
		</>
	);
};

export default Personajes;
