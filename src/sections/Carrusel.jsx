import box from '../assets/icon/box-svgrepo-com.svg';
import star from '../assets/icon/star-svgrepo-com.svg';
import cordero from '../assets/icon/sheep-svgrepo-com.svg';
import rose from '../assets/icon/rose-svgrepo-com.svg';
import fox from '../assets/icon/fox-svgrepo-com.svg';
import snake from '../assets/icon/snake-svgrepo-com.svg';
import airplane from '../assets/icon/airplane-svgrepo-com.svg';
import baobab from '../assets/icon/baobab.png';
import bombilla from '../assets/icon/bombilla-led.png';
import cerveza from '../assets/icon/cerveza.png';
import corona from '../assets/icon/corona.png';
import empresario from '../assets/icon/empresario.png';
import espejo from '../assets/icon/espejo.png';
import globo from '../assets/icon/globo-terraqueo.png';

const Carrusel = () => {
	return (
		<>
			<div className="overflow-hidden bg-[#012A4A] text-white pb-4">
				{/* Row 1 */}
				<div className="whitespace-nowrap animate-marquee text-6xl lg:text-[7vw] font-heading font-semibold leading-[1] tracking-tight">
					<span className="flex gap-4 lg:gap-8 mx-8">
						<img src={star} alt="" className=" w-[7vw]" />
						<img src={cordero} alt="" className="w-[7vw]" />
						<img src={rose} alt="" className=" w-[7vw]" />
						<img src={box} alt="" className=" w-[7vw]" />
						<img src={fox} alt="" className=" w-[7vw]" />
						<img src={snake} alt="" className=" w-[7vw]" />
						<img src={airplane} alt="" className=" w-[7vw]" />
						<img src={baobab} alt="" className=" w-[7vw]" />
						<img src={bombilla} alt="" className=" w-[7vw]" />
						<img src={cerveza} alt="" className=" w-[7vw]" />
						<img src={corona} alt="" className=" w-[7vw]" />
						<img src={empresario} alt="" className=" w-[7vw]" />
						<img src={espejo} alt="" className=" w-[7vw]" />
						<img src={globo} alt="" className=" w-[7vw]" />
						<img src={star} alt="" className=" w-[7vw]" />
						<img src={cordero} alt="" className="w-[7vw]" />
						<img src={rose} alt="" className=" w-[7vw]" />
						<img src={box} alt="" className=" w-[7vw]" />
						<img src={fox} alt="" className=" w-[7vw]" />
						<img src={snake} alt="" className=" w-[7vw]" />
						<img src={airplane} alt="" className=" w-[7vw]" />
						<img src={baobab} alt="" className=" w-[7vw]" />
						<img src={bombilla} alt="" className=" w-[7vw]" />
						<img src={cerveza} alt="" className=" w-[7vw]" />
						<img src={corona} alt="" className=" w-[7vw]" />
						<img src={empresario} alt="" className=" w-[7vw]" />
						<img src={espejo} alt="" className=" w-[7vw]" />
						<img src={globo} alt="" className=" w-[7vw]" />
					</span>
				</div>
			</div>
		</>
	);
};

export default Carrusel;
